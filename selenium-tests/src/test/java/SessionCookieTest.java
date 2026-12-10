
import org.junit.jupiter.api.Test;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;

import java.io.File;
import java.nio.file.*;

import static org.junit.jupiter.api.Assertions.*;

public class SessionCookieTest {

    @Test
    public void testCookieClearing() throws Exception {

        WebDriver driver = new ChromeDriver();

        try {
            driver.get("http://localhost:5173");

            // Add a test cookie
            Cookie testCookie = new Cookie.Builder(
                    "testSession", "12345").path("/").build();

            driver.manage().addCookie(testCookie);

            // Verify that cookie exists
            assertNotNull(
                    driver.manage().getCookieNamed("testSession"));

            // Clear all cookies
            driver.manage().deleteAllCookies();

            // Verify that cookie has been removed
            assertNull(
                    driver.manage().getCookieNamed("testSession"));

            // Reload the website
            driver.navigate().refresh();

            assertTrue(
                    driver.findElement(By.tagName("body")).isDisplayed());

            System.out.println("SESSION AND COOKIE TEST PASSED!");

        } finally {
            try {
                File screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.FILE);

                Path folder = Path.of("screenshots");
                Files.createDirectories(folder);

                Files.copy(
                        screenshot.toPath(),
                        folder.resolve("SessionCookieTest.png"),
                        StandardCopyOption.REPLACE_EXISTING);

                System.out.println(
                        "Screenshot saved: SessionCookieTest.png");

            } finally {
                driver.quit();
            }
        }
    }
}
