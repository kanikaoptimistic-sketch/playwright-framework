//select drop down
import { test, expect } from '@playwright/test';
import { link } from 'node:fs';

const SITE = 'https://the-internet.herokuapp.com';

test('select an option from a dropdown', async ({ page }) => {
  await page.goto(`${SITE}/dropdown`);
  const dropdown = page.locator('#dropdown');

  await dropdown.selectOption('Option 2');            // select by visible label
  await expect(dropdown).toHaveValue('2');            // check the selected value
});


//work with checkboxes

test('work with checkboxes', async ({ page }) => {
    await page.goto(`${SITE}/checkboxes`);
    const checkboxes = page.getByRole('checkbox');   // both checkbox inputs
  
    const first = checkboxes.first();
    const second = checkboxes.last();
  
    await first.check();                    // was unchecked → now checked
    await second.uncheck();                 // was checked → now unchecked
  
    await expect(first).toBeChecked();
    await expect(second).not.toBeChecked();
  });


  //clicking a link new tab opens, handle that
   test('clicking a link new tab opens in a separate window',async({page,context})=>
   {
     await page.goto(`${SITE}/windows`);
     
     // 1. Start listening for a new page BEFORE clicking (no await here)
     const newPagePromise = context.waitForEvent('page');

     // 2. Click the link that opens the new tab
     await page.getByRole('link',{name:'Click Here'}).click();

     // 3. Now wait for the new tab and get hold of it
     const newPage= await newPagePromise;

     // 4. Work in the new tab
     await expect (newPage.getByRole('heading')).toHaveText('New Window');


     //5.add a check that the new tab's URL contains /windows/new
     await expect (newPage).toHaveURL('https://the-internet.herokuapp.com/windows/new');


     // 6. The original tab is still there and unchanged
     await expect (page.getByRole('heading')).toHaveText('Opening a new window');
   });


    //upload a file
     test('upload a file', async ({ page }) => {
        await page.goto(`${SITE}/upload`);
      
        await page.locator('#file-upload').setInputFiles('test-data/sample.txt');
        await page.locator('#file-submit').click();
      
        await expect(page.getByRole('heading')).toHaveText('File Uploaded!');
        await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');
      });


      //download a file
      test('download a file', async ({ page }) => {
        await page.goto(`${SITE}/download`);
        const firstFile = page.locator('#content a').first();
        const fileName = (await firstFile.textContent())?.trim();
      
        // 1. Start listening for the download BEFORE clicking (no await)
        const downloadPromise = page.waitForEvent('download');
      
        // 2. Click the link, which starts the download
        await firstFile.click();
      
        // 3. Now wait for the download and get hold of it
        const download = await downloadPromise;
      
        // 4. Check the downloaded file's name matches the link
        expect(download.suggestedFilename()).toBe(fileName);
      });


      //work with frames
      test('read text inside an iframe', async ({ page }) => {
        await page.goto(`${SITE}/iframe`);
      
        const frame = page.frameLocator('#mce_0_ifr');            // 1. step into the iframe
        const editor = frame.locator('#tinymce');                 // 2. find elements inside it
      
        await expect(editor).toContainText('Your content goes here.');
      });


      //Popup OR Alert Handling
      test('accept a JS alert', async ({ page }) => {
        await page.goto(`${SITE}/javascript_alerts`);
      
        page.once('dialog', async dialog => {
          expect(dialog.message()).toBe('I am a JS Alert');   // check the alert's text
          await dialog.accept();                              // click OK
        });
      
        await page.getByRole('button', { name: 'Click for JS Alert' }).click();
        await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
      });


      //JS Confirm
      test('dismiss a JS Confirm', async ({ page }) => {
        await page.goto(`${SITE}/javascript_alerts`);
      
        page.once('dialog', async dialog => {
          expect(dialog.message()).toBe('I am a JS Confirm');   // check the alert's text
          await dialog.dismiss();                              // click cancel
        });

        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
      });


      //JS Prompt
      test('accept a JS Prompt', async ({ page }) => {
        await page.goto(`${SITE}/javascript_alerts`);
      
        page.once('dialog', async dialog => {
          expect(dialog.message()).toBe('I am a JS prompt');   // check the alert's text
          await dialog.accept('Kanika');                       //accept with some Value    
        });

        await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
        await expect(page.locator('#result')).toHaveText('You entered: Kanika');
      });