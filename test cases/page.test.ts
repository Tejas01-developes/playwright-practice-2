import  {test, expect } from "@playwright/test"

const baseurl='http://localhost:5173'

test.describe("page navigation tyesting",()=>{


    test("from login to  register page",async({page})=>{

        await page.goto(`${baseurl}/`)

        const loginpage=page.getByRole("button",{name:"Login"})
        await expect(loginpage).toBeVisible()
        await loginpage.click()
        await expect(page).toHaveURL(`${baseurl}/register`)

    })


    test("from register to  login page",async({page})=>{

        await page.goto(`${baseurl}/register`)

        const registerpage=page.getByRole("button",{name:"Register"})
        await expect(registerpage).toBeVisible()
       await  registerpage.click()
        await expect(page).toHaveURL(`${baseurl}/`)

    })

})