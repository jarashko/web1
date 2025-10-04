import java.util.HashMap;

public class Validator {

    private static HashMap<String, String> parseRequestParams(String query) throws InvalidArguments {
        if (query.isEmpty()) throw new InvalidArguments();
        HashMap<String, String> requestParams = new HashMap<>();

        try {
            for (String paramPair : query.split("&")) {
                String[] keyValue = paramPair.split("=");
                if (keyValue.length == 2) {
                    requestParams.put(keyValue[0], keyValue[1]);
                } else {
                    requestParams.put(keyValue[0], "");
                }
            }
        } catch (Exception e) { throw new InvalidArguments(); }

        return requestParams;
    }

    private static boolean checkRequestParams(HashMap<String, String> requestParams) {
        if (requestParams.size() != 3) return false;
        if (!requestParams.containsKey("x")) return false;
        if (!requestParams.containsKey("y")) return false;
        if (!requestParams.containsKey("r")) return false;
        return true;
    }

    public static HashMap<String, Float> processRequestParams(String query) throws InvalidArguments {
        query = query.replaceAll(",", ".");
        HashMap<String, String> requestParams = parseRequestParams(query);
        if (!checkRequestParams(requestParams)) throw new InvalidArguments();
        HashMap<String, Float> castedRequestParams = new HashMap<>();
        try {
            castedRequestParams.put("x", Float.parseFloat(requestParams.get("x")));
            castedRequestParams.put("y", Float.parseFloat(requestParams.get("y")));
            castedRequestParams.put("r", Float.parseFloat(requestParams.get("r")));
            return castedRequestParams;
        } catch (NumberFormatException e) {
            throw new InvalidArguments();
        }
    }

    public static void checkRequestParamsInRange(HashMap<String, Float> requestParams) throws InvalidArguments {
        Float x = requestParams.get("x");
        Float y = requestParams.get("y");
        Float r = requestParams.get("r");

        if (x > 3 || x < -5) throw new InvalidArguments();
        if (y < -5 || y > 5) throw new InvalidArguments();
        if (r < 1 || r > 3) throw new InvalidArguments();
    }

}
