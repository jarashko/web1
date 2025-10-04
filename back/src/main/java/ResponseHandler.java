import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;

public class ResponseHandler {

    public static void sendResponse(boolean response, LocalDateTime time, int code, String codeExplain) {
        String timeFormatted = time.format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss:SSS"));
        String JSONResponse = "{\"inArea\": %b, \"time\": \"%s\"}".formatted(response, timeFormatted);

        String httpResponse = """
                HTTP/1.1 %d %s
                Content-Type: application/json
                Content-Length: %d
                
                %s
                """.formatted(code, codeExplain, JSONResponse.getBytes(StandardCharsets.UTF_8).length, JSONResponse);

        System.out.println(httpResponse);
    }

    public static void sendResponse(int code, String codeExplain) {
        String httpResponse = """
                HTTP/1.1 %d %s
                Content-Type: application/json
                Content-Length: 0
                
                """.formatted(code, codeExplain);

        System.out.println(httpResponse);
    }

}
