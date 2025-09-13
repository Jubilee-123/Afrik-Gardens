// let username;
const commentForm = document.getElementById("commentForm")
const addCommentPrompt = document.getElementById("addCommentPrompt")
const signinCom = document.getElementById("signinCom")
const API_URL = "https://restaurantly-ise8.onrender.com"

// let client_id;
// axios.get(API_URL + "/get-client")
// .then(res => {
//     client_id = res.data.client_id
//     window.onload = function () {
//         google.accounts.id.initialize({
//             client_id: client_id,
//             callback: handleCredentialResponse
//         });

//         google.accounts.id.renderButton(
//             document.getElementById("signinPrompt"), 
//             { theme: "outline", size: "large" }
//         );
//     };
// })
// .catch(err => console.error(err))

// This function was made to handle google sign in response
// window.handleCredentialResponse = async function (response) {
//     const idToken = response.credential;
//     try {
//         const serverResponse = await axios.post(API_URL + '/verify-token', {
//             token: idToken
//         });
//         username = serverResponse.data.username;
//         toggleCommenting(true)
//     } catch (err) {
//         console.error("Token verification failed:", err);
//     }
// }


// function toggleCommenting(toggle){
//     if (!toggle){
//         signinPrompt.style.display = "block"
//         signinCom.style.display = "block"
//         addCommentPrompt.style.display = "none"
//     }
//     else {
//         signinPrompt.style.display = "none"
//         signinCom.style.display = "none"
//         addCommentPrompt.style.display = "block"
//     }
// }
// toggleCommenting(Boolean(username))


document.getElementById("commentForm").addEventListener("submit", async function(e){
    e.preventDefault();
    const submitBtn = this.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    const comment = document.getElementById("textarea").value
    const username = document.getElementById("commentName").value

    try {

        const response = await axios.post(API_URL + '/post-comment', {
            username,
            comment
        });
        const list = document.getElementById("comments")

        const div = document.createElement("div");
        div.classList.add("container-fluid");

        const comment_username = document.createElement("span");
        comment_username.style.color = "brown";
        comment_username.innerText = response.data.post.username;

        const date = document.createElement("span");
        date.style.position = "relative";
        date.style.left = "10px";
        date.style.opacity = "0.5";
        date.innerText = response.data.post.date;

        const message = document.createElement("p");
        message.innerText = response.data.post.comment;

        div.appendChild(comment_username);
        div.appendChild(date);
        div.appendChild(message);

        list.insertBefore(div, list.firstChild);;
    } catch (error) {
        console.error(error);
    } finally {
        submitBtn.disabled = false
    }
    return false
})

document.addEventListener("DOMContentLoaded", async () => {
    const list = document.getElementById("comments")
    const spinner = document.getElementById("loading-spinner");

    await axios.get(API_URL + "/get-comments")
    .then(data => {
        const comments = data.data.message;
        if (!comments || comments.length === 0) {
            const noMessage = document.createElement("p");
            noMessage.innerText = "No comments yet.";
            noMessage.style.opacity = "0.6";
            noMessage.style.fontStyle = "italic";
            list.appendChild(noMessage);
            return;
        }

        for (let comment of comments) {
            const div = document.createElement("div");
            div.classList.add("container-fluid");

            const comment_username = document.createElement("span");
            comment_username.style.color = "brown";
            comment_username.innerText = comment.username;

            const date = document.createElement("span");
            date.style.position = "relative";
            date.style.left = "10px";
            date.style.opacity = "0.5";
            date.innerText = comment.date;

            const message = document.createElement("p");
            message.innerText = comment.comment;

            div.appendChild(comment_username);
            div.appendChild(date);
            div.appendChild(message);

            list.appendChild(div);
        }
    })
    .catch(err => console.error(err))
    .finally(()=> spinner.style.display = "none");
})

