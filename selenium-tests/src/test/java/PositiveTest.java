
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

import static org.junit.jupiter.api.Assertions.assertTrue;

public class PositiveTest {

    @Test
    public void testWebsiteOpensSuccessfully() throws Exception {

        WebDriver driver = new ChromeDriver();

        try {
            driver.get("http://localhost:5173");

            // Positive test: valid website URL
            assertTrue(driver.getTitle() != null
                    && !driver.getTitle().trim().isEmpty(),
                    "Website title should not be empty");

            assertTrue(driver.getCurrentUrl().contains("localhost:5173"),
                    "Website should open at the correct URL");

            System.out.println("POSITIVE TEST PASSED!");

        } finally {
            try {
                File screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.FILE);

                Path folder = Path.of("screenshots");
                Files.createDirectories(folder);

                Files.copy(
                        screenshot.toPath(),
                        folder.resolve("PositiveTest.png"),
                        StandardCopyOption.REPLACE_EXISTING);

                System.out.println(
                        "Screenshot saved: screenshots/PositiveTest.png");

            } finally {
                driver.quit();
            }
        }
    }
}
