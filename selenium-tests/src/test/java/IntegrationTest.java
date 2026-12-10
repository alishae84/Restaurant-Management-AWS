
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

import static org.junit.jupiter.api.Assertions.*;

public class IntegrationTest {

    @Test
    public void testPageAndElementsWorkTogether() throws Exception {

        WebDriver driver = new ChromeDriver();

        try {
            driver.get("http://localhost:5173");

            // Find the page body
            WebElement body = driver.findElement(By.tagName("body"));

            // Verify that the page is visible
            assertTrue(body.isDisplayed());

            // Find links on the page
            int linkCount = driver.findElements(By.tagName("a")).size();

            // Verify that page elements are available
            assertTrue(linkCount > 0,
                    "The homepage should contain navigation links");

            System.out.println("INTEGRATION TEST PASSED!");

        } finally {

            // Automatically capture screenshot
            File screenshot = ((TakesScreenshot) driver)
                    .getScreenshotAs(OutputType.FILE);

            Path folder = Path.of("screenshots");
            Files.createDirectories(folder);

            Files.copy(
                    screenshot.toPath(),
                    folder.resolve("IntegrationTest.png"),
                    StandardCopyOption.REPLACE_EXISTING);

            System.out.println(
                    "Screenshot saved: screenshots/IntegrationTest.png");

            driver.quit();
        }
    }
}
