const isOTPInputVisible = () => {
    const style = document.getElementById('otp').style.display
    return style ? true : false
}
const getWeatherData = async () => {
    const res = await fetch('https://dummyjson.com/products/1')
    const data = await res.json()
    document.getElementById('test').innerHTML = `Product Name: ${data.title} <br></br>Price $${data.price}`
}
const loginBtn = document.getElementById('cont_btn')
loginBtn.addEventListener('click', async () => {
    loginBtn.disabled = true
    const mobile = document.getElementById('mobile')
    const otp = document.getElementById('otp')
    document.getElementById('output').innerHTML = `Welcome ${mobile.value}`
    document.getElementById('msg').innerHTML = 'Loading Data...'
    await getWeatherData()
    document.getElementById('msg').innerHTML = ''
});

// document.getElementById('myapi').addEventListener('click', async () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
//     const data = await res.json()
//     document.getElementById('output').textContent = JSON.stringify(data, null, 2);
// });