const heroForm = document.getElementById('heroForm');

heroForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const { name, email, talent } = heroForm.elements;

    if(name.value && email.value && talent.value) {
        alert(`Thank you, ${name.value}! Your talent "${talent.value}" has been recorded.`);
        heroForm.reset();
    } else {
        alert("Please fill all fields!");
    }
});
