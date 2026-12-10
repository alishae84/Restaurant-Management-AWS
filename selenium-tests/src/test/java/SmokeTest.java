
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.*;

public class SmokeTest {

    @Test
    public void testHomePageLoads() throws IOException {

        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");

        WebDriver driver = new ChromeDriver(options);

        try {
            driver.get("http://localhost:5173");

            WebDriverWait wait = new WebDriverWait(
                    driver, Duration.ofSeconds(10));

            WebElement heading = wait.until(
                    ExpectedConditions.visibilityOfElementLocated(
                            By.tagName("h1")));

            assertEquals(
                    "Delicious Food, Made for You",
                    heading.getText());

            WebElement menuLink = driver.findElement(
                    By.linkText("Explore Menu"));

            assertTrue(menuLink.isDisplayed());

            System.out.println("SMOKE TEST PASSED!");

        } finally {

            // Capture screenshot automatically
            File screenshot = ((TakesScreenshot) driver)
                    .getScreenshotAs(OutputType.FILE);

            Path folder = Path.of("screenshots");
            Files.createDirectories(folder);

            Files.copy(
                    screenshot.toPath(),
                    folder.resolve("SmokeTest.png"),
                    java.nio.file.StandardCopyOption.REPLACE_EXISTING);

            System.out.println("Screenshot saved: screenshots/SmokeTest.png");

            driver.quit();
        }
    }
}
