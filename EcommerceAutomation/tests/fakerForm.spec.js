
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Student Registration Form using Faker', async ({ page }) => {

    // 1. Generate random test data
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email();
    const mobile = faker.string.numeric(10);
    const dob = faker.date.birthdate({ mode: 'age', min: 18, max: 25 });

    const day = String(dob.getDate()).padStart(2, '0');
    const month = dob.toLocaleString('en-US', { month: 'long' });
    const year = dob.getFullYear();
    const dateOfBirth = `${day} ${month} ${year}`;

    // 2. Display generated data in console
    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    console.log('Email:', email);
    console.log('Mobile:', mobile);
    console.log('Date of Birth:', dateOfBirth);

    // 3. Navigate to DemoQA Practice Form
    await page.goto('https://demoqa.com/automation-practice-form');

    // 4. Enter student details
    await page.locator('#firstName').fill(firstName);
    await page.locator('#lastName').fill(lastName);
    await page.locator('#userEmail').fill(email);
    await page.locator('#userNumber').fill(mobile);

    // 5. Select Gender
    await page.getByText('Male', { exact: true }).click();

    // 6. Enter Date of Birth
    await page.locator('#dateOfBirthInput').fill(dateOfBirth);
    await page.locator('#dateOfBirthInput').press('Enter');

    // 7. Select Subject
    await page.locator('#subjectsInput').fill('Maths');
    await page.getByText('Maths', { exact: true }).click();

    // 8. Select Hobbies
    await page.getByText('Sports', { exact: true }).click();
    await page.getByText('Reading', { exact: true }).click();

    // 9. Select State
    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).click();

    // 10. Select City
    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).click();

    // 11. Submit the form
    await page.locator('#submit').click();

    // 12. Verify successful submission
    await expect(page.locator('#example-modal-sizes-title-lg'))
        .toHaveText('Thanks for submitting the form');

    console.log('Student registration form submitted successfully!');
});
