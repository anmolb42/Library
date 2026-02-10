import './style.css'


document.querySelector('#app').innerHTML = `
  <form>
    <input type='email' id='email' placeholder='Enter your email' />

    <input type='password' id='password' placeholder='Enter your password' />

  
    <label for='idType'> Choose your pass: </label>
    <select id='idType'>
    <option id='admin'>Admin</option>
    <option id='member'>Member</option>
    </select>

    <button id='login'> Login </button>
  </form>
`


