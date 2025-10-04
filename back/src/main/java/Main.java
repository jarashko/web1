import com.fastcgi.FCGIInterface;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.logging.Logger;

public class Main {

    public static Logger logger = Logger.getLogger("server-logger");
    public static DateTimeFormatter dateTimeFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss:SSS");

    public static void main(String[] args) {
        logger.info("Server initialized;");
        while (new FCGIInterface().FCGIaccept() >= 0) {
            try {
                LocalDateTime requestProcessStart = LocalDateTime.now();
                logger.info("Server process started at: %s;".formatted(requestProcessStart.format(dateTimeFormatter)));

                String method = FCGIInterface.request.params.getProperty("REQUEST_METHOD");
                if (!method.equals("GET") && !method.equals("POST")) {
                    logger.warning(String.format("Method %s not allowed;", method));
                    throw new MethodNotAllowed();
                }

                String uri = FCGIInterface.request.params.getProperty("REQUEST_URI").split("\\?")[0];
                if (!uri.equals("/fcgi-bin/back.jar")) {
                    logger.warning(String.format("Request uri: %s not supported;", uri));
                    throw new InvalidArguments();
                }

                String query;
                if (method.equals("POST")) {
                    try {
                        byte[] buffer = new byte[1024];
                        int bytesRead = FCGIInterface.request.inStream.read(buffer);
                        query = new String(buffer, 0, bytesRead);
                        logger.info("Started to process POST request body: %s;".formatted(query));
                    } catch (Exception e) {
                        logger.warning("Error reading POST body: " + e.getMessage());
                        query = "";
                    }
                } else {
                    query = FCGIInterface.request.params.getProperty("QUERY_STRING");
                    logger.info("Started to process GET request: %s;".formatted(query));
                }
                HashMap<String, Float> processedRequestParams = Validator.processRequestParams(query);
                logger.info("Request params were casted: %s;".formatted(processedRequestParams.toString()));
                Validator.checkRequestParamsInRange(processedRequestParams);
                logger.info("Request params are in valid range;");
                boolean requestPointInArea = Checker.checkPointInArea(processedRequestParams);
                logger.info("Request points in area status is: %b;".formatted(requestPointInArea));
                ResponseHandler.sendResponse(requestPointInArea, requestProcessStart, 200, "OK");
                LocalDateTime requestProcessFinish = LocalDateTime.now();
                logger.info("Server process finished at: %s;".formatted(requestProcessFinish.format(dateTimeFormatter)));
            } catch (InvalidArguments e) {
                logger.warning("Invalid request arguments;");
                ResponseHandler.sendResponse(400, "Bad Request");
            } catch (MethodNotAllowed e) {
                ResponseHandler.sendResponse(405, "Method not allowed");
            } catch (Exception e) {
                logger.warning(e.getMessage());
                ResponseHandler.sendResponse(500, "Internal Server Error");
            }
        }
    }
}