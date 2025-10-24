    const jobs = [
      { title: "Промоутер в ТРЦ", age: "с 16 лет", pay: "600 тг/час", city: "Павлодар" },
      { title: "Курьер по району", age: "с 17 лет", pay: "800 тг/час", city: "Алматы" },
      { title: "Помощник в кофейне", age: "с 15 лет", pay: "500 тг/час", city: "Астана" },
      { title: "Оператор call-центра (удалённо)", age: "с 16 лет", pay: "700 тг/час", city: "Онлайн" },
      { title: "Промоутер на мероприятии", age: "с 16 лет", pay: "600 тг/час", city: "Шымкент" },
      { title: "Раздача листовок", age: "с 14 лет", pay: "400 тг/час", city: "Караганда" },
      { title: "Помощник флориста", age: "с 15 лет", pay: "550 тг/час", city: "Павлодар" },
      { title: "Упаковщик подарков", age: "с 14 лет", pay: "500 тг/час", city: "Алматы" },
      { title: "Ассистент администратора в фитнес-зале", age: "с 17 лет", pay: "750 тг/час", city: "Астана" },
    ];

    const container = document.getElementById("jobContainer");
    const popup = document.getElementById("popup");
    const modal = document.getElementById("modalOverlay");
    const jobTitleHeader = document.getElementById("jobTitle");
    let selectedJob = null;

    function renderJobs(list) {
      container.innerHTML = "";
      list.forEach(job => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <h2>${job.title}</h2>
          <p><b>Возраст:</b> ${job.age}</p>
          <p><b>Оплата:</b> ${job.pay}</p>
          <p><b>Город:</b> ${job.city}</p>
          <p class="verified">Проверено ✓</p>
          <button class="apply-btn">Откликнуться</button>
        `;
        card.querySelector(".apply-btn").addEventListener("click", () => openModal(job.title));
        container.appendChild(card);
      });
    }

    function openModal(jobTitle) {
      selectedJob = jobTitle;
      jobTitleHeader.textContent = `Отклик на: ${jobTitle}`;
      modal.style.display = "flex";
    }

    function closeModal() {
      modal.style.display = "none";
      clearInputs();
    }

    function clearInputs() {
      document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("city").value = "";
      document.getElementById("phone").value = "";
    }

    function showPopup() {
      popup.classList.add("show");
      setTimeout(() => popup.classList.remove("show"), 2000);
    }

    function submitForm() {
      const name = document.getElementById("name").value.trim();
      const age = document.getElementById("age").value.trim();
      const city = document.getElementById("city").value.trim();
      const phone = document.getElementById("phone").value.trim();

      if (!name || !age || !city || !phone) {
        alert("Пожалуйста, заполните все поля.");
        return;
      }

      closeModal();
      showPopup();
      console.log(`Отклик на "${selectedJob}" от ${name}, ${age} лет, ${city}, ${phone}`);
    }

    function searchJobs() {
      const query = document.getElementById("searchInput").value.toLowerCase();
      const filtered = jobs.filter(j => j.title.toLowerCase().includes(query));
      renderJobs(filtered);
    }

    document.getElementById("searchBtn").addEventListener("click", searchJobs);
    document.getElementById("searchInput").addEventListener("input", searchJobs);
    document.getElementById("cancelBtn").addEventListener("click", closeModal);
    document.getElementById("submitBtn").addEventListener("click", submitForm);

    renderJobs(jobs);