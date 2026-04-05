https://www.saucedemo.com/

user: standard_user
pass: secret_sauce

create a login test case for this site 
find 'username' placeholder and input/fill the user
find 'password' placeholder and input/fill the pass
find login button which has 'Login' text and click on it

check the url will be 'https://www.saucedemo.com/inventory.html'
find if 'Products' text is visible on the page

click on 'Add to cart' button of the first product on the page
click on link with class 'shopping_cart_link' and go to cart

click on element with id 'checkout' 
check the url will be 'https://www.saucedemo.com/checkout-step-one.html'
find the element with data-test as 'firstName' and fill 'Shivam'
find the element with data-test as 'lastName' and fill 'Sangani'
find the element with data-test as 'postalCode' and fill '444001'

wait for 10s on this page
then click on button with id as 'continue'


check the url will be 'https://www.saucedemo.com/checkout-step-two.html'
find the element with div class as 'cart_quantity' 
and verify if value is '1'

click on button with id 'finish'

check if url is 'https://www.saucedemo.com/checkout-complete.html'
check if this 'Thank you for your order!' text exist on page


folder structure
2 test of playwright
debug by adding breakpoint
understand code
understand modules "test" and "expect"
one command npm init 
how to inspect html 
toHaveTitle
toBeVisible
getByRole
goto

how to identify the element uniqueness
locator - passing correct value to locator is crucial
