
  const card = document.getElementById('card');
  const toSignup = document.getElementById('toSignup');
  const toLogin = document.getElementById('toLogin');
  const signupForm = document.getElementById('signupForm');
  const loginForm = document.getElementById('loginForm');

  toSignup.addEventListener('click', () => card.classList.add('flipped'));
  toLogin.addEventListener('click', () => card.classList.remove('flipped'));

  // 🔗 رابط MockAPI  
  const API_URL = "https://6872212d76a5723aacd3b750.mockapi.io/date_user";

  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('signupUser').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPass').value.trim();

    const passRegex = /^[A-Za-z0-9]{8,15}$/;
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!username || !email || !password) {
      alert("Please fill in all fields!");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("الرجاء إدخال إيميل صحيح مثل: name@gmail.com");
      return;
    }

    if (!passRegex.test(password)) {
      alert("كلمة المرور يجب أن تكون 8-15 حروف أو أرقام فقط.");
      return;
    }

    try {
      // هيشوف لو المستخدم موجودوا قبل كده
      const res = await fetch(API_URL);
      const users = await res.json();
      const exists = users.find(u => u.username === username || u.email === email);

      if (exists) {
        alert("User already exists!");
        return;
      }

      // نعمل POST للمستخدم الجديد
      const createRes = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });

      if (createRes.ok) {
        alert("✅ Account created successfully! Please login.");
        signupForm.reset();
        card.classList.remove('flipped');
      } else {
        alert("❌ Signup failed. Try again later.");
      }

    } catch (err) {
      console.error(err);
      alert("⚠️ Network or server error!");
    }
  });

  //  تسجيل الدخول
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const usernameOrEmail = document.getElementById('loginUser').value.trim().toLowerCase();
    const password = document.getElementById('loginPass').value.trim();

    try {
      const res = await fetch(API_URL);
      const users = await res.json();

      const validUser = users.find(u =>
        (u.username.toLowerCase() === usernameOrEmail || u.email.toLowerCase() === usernameOrEmail) &&
        u.password === password
      );

      if (validUser) {
        localStorage.setItem("currentUser", JSON.stringify(validUser));
        card.classList.add('fade-out');
        setTimeout(() => {
          window.location.href = "home.html"; 
        }, 700);
      } else {
        alert("❌ Invalid username or password!");
      }

    } catch (err) {
      console.error(err);
      alert("⚠️ Network or server error!");
    }
  });

  // 🌟 النجوم الخلفية (جمالية فقط)
  const starCount = 100;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 3 + 2 + 'px';
    star.style.width = size;
    star.style.height = size;
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(star);
  }