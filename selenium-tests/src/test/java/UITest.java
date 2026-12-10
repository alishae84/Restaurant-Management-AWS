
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

public class UITest {

    @Test
    public void testWebsiteElements() throws Exception {

        WebDriver driver = new ChromeDriver();

        try {
            driver.get("http://localhost:5173");

            // Check whether the page has loaded
            assertTrue(driver.getTitle().length() > 0);

            // Check whether the body is visible
            WebElement body = driver.findElement(By.tagName("body"));
            assertTrue(body.isDisplayed());

            // Check whether navigation links are available
            assertTrue(driver.findElements(By.tagName("a")).size() > 0);

            System.out.println("UI TEST PASSED!");

        } finally {

            // Automatically capture screenshot
            File screenshot = ((TakesScreenshot) driver)
                    .getScreenshotAs(OutputType.FILE);

            Path folder = Path.of("screenshots");
            Files.createDirectories(folder);

            Files.copy(
                    screenshot.toPath(),
                    folder.resolve("UITest.png"),
                    StandardCopyOption.REPLACE_EXISTING);

            System.out.println("Screenshot saved: screenshots/UITest.png");

            driver.quit();
        }
    }
}
