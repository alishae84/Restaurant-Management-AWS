
import org.junit.jupiter.api.Test;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import java.io.File;
import java.nio.file.*;

import static org.junit.jupiter.api.Assertions.*;

public class NavigationTest {

    @Test
    public void testNavigationLinks() throws Exception {

        WebDriver driver = new ChromeDriver();

        try {
            driver.get("http://localhost:5173");

            var links = driver.findElements(By.tagName("a"));

            assertTrue(links.size() > 0,
                    "Navigation links should be available");

            boolean clickableLinkFound = false;

            for (WebElement link : links) {
                if (link.isDisplayed() && link.isEnabled()) {
                    clickableLinkFound = true;
                    break;
                }
            }

            assertTrue(clickableLinkFound,
                    "At least one navigation link should be clickable");

            System.out.println("NAVIGATION TEST PASSED!");

        } finally {
            try {
                File screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.FILE);

                Path folder = Path.of("screenshots");
                Files.createDirectories(folder);

                Files.copy(screenshot.toPath(),
                        folder.resolve("NavigationTest.png"),
                        StandardCopyOption.REPLACE_EXISTING);

                System.out.println("Screenshot saved: NavigationTest.png");
            } finally {
                driver.quit();
            }
        }
    }
}
