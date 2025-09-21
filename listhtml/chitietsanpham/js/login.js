document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const toggleForm = document.getElementById("toggleForm");

  toggleForm.addEventListener("click", function (event) {
    event.preventDefault();
    signupForm.classList.toggle("hidden");
    loginForm.classList.toggle("hidden");
  });

  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Tạo đối tượng người dùng mới
    const user = {
      name: name,
      email: email,
      password: password,
    };

    // Lưu trữ đối tượng người dùng vào tệp JSON
    saveUser(user);

    console.log("Tạo tài khoản thành công!");
  });

  function saveUser(user) {
    // Lấy danh sách người dùng từ tệp JSON (nếu có)
    let userList = [];
    const userListString = localStorage.getItem("users");
    if (userListString) {
      userList = JSON.parse(userListString);
    }

    // Thêm người dùng mới vào danh sách
    userList.push(user);

    // Lưu danh sách người dùng mới vào tệp JSON
    localStorage.setItem("users", JSON.stringify(userList));
  }
});
