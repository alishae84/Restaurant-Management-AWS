
import org.junit.jupiter.api.Test;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.edge.EdgeDriver;

import java.io.File;
import java.nio.file.*;

import static org.junit.jupiter.api.Assertions.*;

public class CrossBrowserTest {

    @Test
    public void testChrome() throws Exception {
        WebDriver driver = new ChromeDriver();

        runBrowserTest(driver, "Chrome");
    }

    @Test
    public void testEdge() throws Exception {

        System.setProperty(
                "webdriver.edge.driver",
                Path.of("drivers", "msedgedriver.exe")
                        .toAbsolutePath().toString());

        WebDriver driver = new EdgeDriver();

        runBrowserTest(driver, "Edge");
    }

    public void runBrowserTest(
            WebDriver driver, String browser) throws Exception {

        try {
            driver.get("http://localhost:5173");

            assertTrue(driver.getTitle().length() > 0);

            assertTrue(
                    driver.findElement(By.tagName("body")).isDisplayed());

            System.out.println(browser + " TEST PASSED!");

        } finally {
            try {
                File screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.FILE);

                Path folder = Path.of("screenshots");
                Files.createDirectories(folder);

                Files.copy(
                        screenshot.toPath(),
                        folder.resolve("CrossBrowser-" + browser + ".png"),
                        StandardCopyOption.REPLACE_EXISTING);

                System.out.println(
                        "Screenshot saved: CrossBrowser-" + browser + ".png");

            } finally {
                driver.quit();
            }
        }
    }
}
