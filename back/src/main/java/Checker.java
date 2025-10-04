import java.util.HashMap;

public class Checker {

    private static boolean checkPointInFirstQuarter(Float x, Float y, Float r) {
        return x > 0 && y > 0 && x * x + y * y <= (r/2) * (r/2);
    }

    private static boolean checkPointInThirdQuarter(Float x, Float y, Float r) {
        return x <= 0 && y <= 0 && x >= -r && y >= -r/2;
    }

    private static boolean checkPointInFourthQuarter(Float x, Float y, Float r) {
        return x >= 0 && y <= 0 && x <= r/2 && y >= -r && y >= -r + 2*x;
    }

    public static boolean checkPointInArea(HashMap<String, Float> requestParams) {
        Float x = requestParams.get("x");
        Float y = requestParams.get("y");
        Float r = requestParams.get("r");

        return checkPointInFirstQuarter(x, y, r)
                || checkPointInThirdQuarter(x, y, r)
                || checkPointInFourthQuarter(x, y, r);
    }

}
