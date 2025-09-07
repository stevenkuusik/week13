fetch("data.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("name").textContent = data.name;
    document.getElementById("location").textContent = data.location;
    document.getElementById("phone").textContent = data.phone;
    document.getElementById("email").textContent = data.email;
    document.getElementById("address").textContent = data.address;
    document.getElementById("licenses").textContent = data.licenses;

    // tähed
    let stars = "";
    for (let i = 0; i < data.stars; i++) {
      stars += '<span class="filled">★</span>';
    }
    document.getElementById("stars").innerHTML = stars;

    // keeled
    document.getElementById("languages").innerHTML =
      data.languages.map(lang => `<p>${lang}</p>`).join("");

    // oskused
    document.getElementById("skills").innerHTML =
      data.skills.map(skill => `<p>${skill}</p>`).join("");

    // hobid
    document.getElementById("hobbies").innerHTML =
      data.hobbies.map(hobby => `<p>${hobby}</p>`).join("");

    // haridus
    document.getElementById("education").innerHTML =
      data.education.map(ed => `<p>${ed}</p>`).join("");

    // töökogemus
    document.getElementById("experience").innerHTML =
      data.experience.map(exp => `<p>${exp}</p>`).join("");

    // täiendav info
    document.getElementById("extra").innerHTML =
      data.extra.map(ex => `<p>${ex}</p>`).join("");

    // karussell
    const carouselImg = document.getElementById("carousel-img");
    let index = 0;
    carouselImg.src = data.carousel[index];
    carouselImg.addEventListener("click", () => {
      index = (index + 1) % data.carousel.length;
      carouselImg.src = data.carousel[index];
    });

    // sotsiaalmeedia
    const instagram = document.getElementById("instagram");
    instagram.src = data.social.instagram.icon;
    instagram.parentElement.href = data.social.instagram.link;

    const facebook = document.getElementById("facebook");
    facebook.src = data.social.facebook.icon;
    facebook.parentElement.href = data.social.facebook.link;
  });
