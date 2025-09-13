const API_URL = "https://restaurantly-ise8.onrender.com"
const CONTACT_URL = API_URL + "/contact-mail";
const PHONE_NUMBER = "+233256958231"

const contact_message = "We are glad you contacted us, we will get back to you!"

const reservation_message_template = (name, guests, date, time, email, message) => `Dear Afrik Gardens Team,

I would like to make a table reservation with the following details:

Name: ${name}
Number of Guests: ${guests}
Date: ${date}
Time: ${time}
Email Address: ${email}

Message:
${message}

Thank you for your assistance.

Best regards,
${name}`

const event_reservation_message_template = (name, date, duration, email, message, days) => {
    if (days !== null){
        duration = `${days} days`
    } else {
        duration = "One day"
    }
    return `Dear Afrik Gardens Team,

    I would like to make an event reservation with the following details:

    Name: ${name}
    Date: ${date}
    Duration: ${duration}
    Email Address: ${email}

    ${message ? `Message:\n${message}\n\n` : ''}Thank you for your assistance.

    Best regards,
    ${name}`;
}


function convertTo12Hour(time24){
    const [hourStr, minute] = time24.split(":")
    let hour = parseInt(hourStr, 10)
    const ampm = hour >= 12 ? "PM" : "AM"

    hour = hour % 12
    hour = hour ? hour : 12

    return `${hour}:${minute} ${ampm}`
}

function setLoading(buttonId, loadingId, isLoading) {
    const button = document.querySelector(`#${buttonId}`);
    const loading = document.querySelector(`#${loadingId}`);
    if (isLoading) {
        loading.classList.add('loading');
        loading.innerText = "Loading";
        button.disabled = true;
    } else {
        loading.classList.remove('loading');
        loading.innerText = "";
        button.disabled = false;
    }
}


document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("reservationForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const name = formData.get("name")
        const email = formData.get("email")
        const time = formData.get("time")
        const guests = formData.get("people")
        const date = new Date(formData.get("date"))
        const message = formData.get("message")
        
        const options = {weekday: "long", year: "numeric", month: "long", day: "numeric"}
        const formattedDate = new Intl.DateTimeFormat("en-us", options).format(date)
        const formattedTime = convertTo12Hour(time)
        
        const reservation = reservation_message_template(name, guests, formattedDate, formattedTime, email, message)
        const encodedMessage = encodeURIComponent(reservation)
        
        const waLink = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`
        

        try {
            setLoading("bookTable", "restaurantLoader", true);
            window.open(waLink, "_blank")
        } catch (error) {
            console.error(error);
        } finally{
            setLoading("bookTable", "restaurantLoader", false);
        }
    });

    const emailForm = document.getElementById("contactForm");

    emailForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const contactData = new FormData(emailForm);
        const message = document.getElementById("contactEmail");

        try {
            setLoading("emailUs", "emailLoader", true);
            await axios.post(CONTACT_URL, contactData);
            message.classList.remove("error-message");
            message.classList.add("sent-message");
            message.innerText = contact_message;
        } catch (error) {
            console.error(error);
            message.classList.remove("sent-message");
            message.classList.add("error-message");
            message.innerText = error.response?.data?.message || "An error occurred while sending your email.";
        } finally {
            setLoading("emailUs", "emailLoader", false);
        }
    });

    const reservationForm = document.getElementById("eventReservationForm")

    reservationForm.addEventListener("submit", function (event){
        event.preventDefault();

        const formData = new FormData(reservationForm);
        const name = formData.get("name")
        const email = formData.get("email")
        const duration = formData.get("duration")
        const date = new Date(formData.get("date"))
        const message = formData.get("message")
        const days = formData.get("days")
        const options = {weekday: "long", year: "numeric", month: "long", day: "numeric"}
        const formattedDate = new Intl.DateTimeFormat("en-us", options).format(date)
        console.log(formData)
        const reservation = event_reservation_message_template(name, formattedDate, duration, email, message, days)
        const encodedMessage = encodeURIComponent(reservation)
        
        const waLink = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`
        

        try {
            setLoading("submitEventReservation", "restaurantLoader", true);
            window.open(waLink, "_blank")
        } catch (error) {
            console.error(error);
        } finally{
            setLoading("submitEventReservation", "restaurantLoader", false);
        }
    })

});
