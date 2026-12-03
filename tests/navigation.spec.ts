import { test, expect } from '@playwright/test';

test.describe('Navigation Validation', () => {
    // Increase timeout for exhaustive crawl
    test.setTimeout(180000);

    test('should navigate through ALL sidebar links', async ({ page }) => {
        // Go to the home page
        await page.goto('/');

        // Click on the "Tutorial" link in the navbar
        const tutorialLink = page.locator('.navbar').getByRole('link', { name: 'Tutorial' });
        await tutorialLink.click();
        await page.waitForLoadState('domcontentloaded');

        // Wait for the sidebar
        const sidebar = page.locator('.theme-doc-sidebar-container');
        await expect(sidebar).toBeVisible();

        // Recursive function to expand all collapsed categories
        async function expandAllCategories() {
            let maxRetries = 50;
            while (maxRetries > 0) {
                const collapsedToggles = page.locator('li.menu__list-item--collapsed > .menu__list-item-collapsible > a.menu__link--sublist');
                const count = await collapsedToggles.count();
                if (count === 0) break;

                console.log(`Remaining collapsed items: ${count}. Expanding next...`);

                // Always try to click the first one that is currently visible/attached
                try {
                    const toggle = collapsedToggles.first();
                    await toggle.scrollIntoViewIfNeeded();
                    await toggle.click({ timeout: 5000 });
                    // Wait for the transition to finish and children to appear
                    await page.waitForTimeout(400);
                } catch (e) {
                    console.log('Expansion click failed, retrying pass...');
                    await page.waitForTimeout(500);
                }
                maxRetries--;
            }
        }

        console.log('Starting sidebar expansion...');
        await expandAllCategories();
        console.log('Expansion complete.');

        // Now gather all links
        const sidebarLinks = page.locator('.theme-doc-sidebar-container a.menu__link');
        const linksCount = await sidebarLinks.count();

        console.log(`Found ${linksCount} total links in the fully expanded sidebar.`);

        const urls: Set<string> = new Set();
        for (let i = 0; i < linksCount; i++) {
            const href = await sidebarLinks.nth(i).getAttribute('href');
            if (href && !href.startsWith('http') && !href.startsWith('#') && href !== '#') {
                const absoluteUrl = new URL(href, page.url()).toString();
                urls.add(absoluteUrl);
            }
        }

        console.log(`Extracted ${urls.size} unique internal documentation URLs to validate.`);

        // Ensure we found the expected substantial number of links (~40-60 based on sidebars.js)
        expect(urls.size).toBeGreaterThan(30);

        // Visit each unique URL
        const urlList = Array.from(urls);
        for (const url of urlList) {
            console.log(`Verifying: ${url}`);
            try {
                const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
                expect(response?.status()).toBe(200);

                const mainContent = page.locator('main');
                await expect(mainContent).toBeVisible();

                const pageNotFound = page.locator('h1:has-text("Page Not Found")');
                await expect(pageNotFound).not.toBeVisible();
            } catch (error) {
                console.error(`Failed to verify ${url}:`, error);
                throw error;
            }
        }

        console.log('All links verified successfully!');
    });

    test('navbar and footer links should be functional', async ({ page }) => {
        await page.goto('/');
        await expect(page.locator('.navbar')).toBeVisible();
        await expect(page.getByRole('link', { name: 'Tutorial' }).first()).toBeVisible();

        const footer = page.locator('footer');
        if (await footer.isVisible()) {
            const links = await footer.locator('a').count();
            expect(links).toBeGreaterThan(0);
        }
    });

    test('home page feature links should be functional', async ({ page }) => {
        await page.goto('/');

        // Find all feature items (we wrap the link inside the col)
        // Actually, in the code I wrapped SVG/H3 in Link
        const featureLinks = page.locator('a[class*="featureLink"]');
        const count = await featureLinks.count();
        expect(count).toBe(9);

        for (let i = 0; i < count; i++) {
            const link = featureLinks.nth(i);
            const href = await link.getAttribute('href');
            const title = await link.locator('h3').textContent();

            console.log(`Checking feature link: ${title} -> ${href}`);
            expect(href).toBeTruthy();

            // Basic verify: check href starts with /docs or external link
            if (href.startsWith('/docs')) {
                // Ensure it's not a broken link placeholder
                expect(href).not.toContain('broken');
                expect(await link.getAttribute('target')).toBeNull();
            } else {
                expect(href).toContain('github.com');
                expect(await link.getAttribute('target')).toBe('_blank');
                expect(await link.getAttribute('rel')).toContain('noopener');
            }
        }
    });
});
