function userForm(req, res) {
    
    res.write(`
         <form action="/submit" method="POST">
        
        <!-- Text Input -->
        <div>
            <label for="name">Full Name:</label>
            <input type="text" id="name" name="userName" placeholder="John Doe" required>
        </div>        
        <br>
        <!-- Email Input -->
        <div>
            <label for="email">Email Address:</label>
            <input type="email" id="email" name="userEmail" placeholder="name@example.com" required>
        </div>
        <br>
        <!-- Submit Button -->
        <div>
            <button type="submit">Submit Form</button>
        </div>
    </form>    
    `)

}
module.exports = userForm