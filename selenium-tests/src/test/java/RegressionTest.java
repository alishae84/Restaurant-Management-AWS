
import org.junit.jupiter.api.Test;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;

import java.io.File;
import java.nio.file.*;

import static org.junit.jupiter.api.Assertions.*;

public class RegressionTest {

    @Test
    public void testExistingHomepageFeatures() throws Exception {

        WebDriver driver = new ChromeDriver();

        try {
            driver.get("http://localhost:5173");

            // Check homepage
            assertTrue(driver.findElement(By.tagName("body")).isDisplayed());

            // Check page content
            String content = driver.findElement(By.tagName("body")).getText();

            assertFalse(content.trim().isEmpty(),
                    "Homepage content should be available");

            // Check navigation links
            assertTrue(driver.findElements(By.tagName("a")).size() > 0,
                    "Navigation links should be available");

            System.out.println("REGRESSION TEST PASSED!");

        } finally {
            try {
                File screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.FILE);

                Path folder = Path.of("screenshots");
                Files.createDirectories(folder);

                Files.copy(screenshot.toPath(),
                        folder.resolve("RegressionTest.png"),
                        StandardCopyOption.REPLACE_EXISTING);

                System.out.println("Screenshot saved: RegressionTest.png");

            } finally {
                driver.quit();
            }
        }
    }
}
