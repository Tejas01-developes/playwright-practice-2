import {expect, test} from "@playwright/test";

test.describe("login page full funcnalities check",()=>{

    test.beforeEach(async({page})=>{
        await page.goto("http://localhost:5173")
    })

    test("should fill the form of the login",async({page})=>{

        const consolepromise=page.waitForEvent('console',(msg)=>msg.type() === "log")

        await page.getByPlaceholder("name").fill("tejas")
        await page.getByPlaceholder("password").fill("12345")


        await page.locator('input[name="gender"][value="Male"]').check();

        await page.locator('input[name="hobby"][value="Gym"]').check();
        await page.locator('input[name="hobby"][value="Cricket"]').check();

        await expect(page.locator('input[name="gender"][value="Male"]')).toBeChecked()

        await expect(page.locator('input[name="hobby"][value="Gym"]')).toBeChecked()
        await expect(page.locator('input[name="hobby"][value="Cricket"]')).toBeChecked()
        await expect(page.locator('input[name="hobby"][value="Swimming"]')).not.toBeChecked()

        await page.getByRole("button",{name:"Login"}).click()


        const consolemessage=await consolepromise;
        const logged=await  consolemessage.args()[0].jsonValue();

        expect(logged).toEqual({
            name:"tejas",
            password:"12345",
            gender:"Male",
            hobby:["Gym","Cricket"]
        })


    })

test("check and uncheck working check",async({page})=>{
const consolelog=await page.waitForEvent("console",(msg)=>msg.type() === "log");

await page.locator('input[name="hobby"][value="Gym"]').check()
await page.locator('input[name="hobby"][value="Cricket"]').check()

await page.locator('input[name="hobby"][value="Cricket"]').uncheck()

await page.getByRole("button",{name:"Login"}).click();

const consolemessage=await consolelog
const logged=await consolemessage.args()[0].jsonValue();

expect(logged.hobby).toEqual(["Gym"])


})


})