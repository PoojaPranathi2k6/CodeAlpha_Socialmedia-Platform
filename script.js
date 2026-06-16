let followers = 0;
let postCount = 0;

function followUser() {

    followers++;

    document.getElementById("followers").textContent = followers;
}

function createPost() {

    const text = document.getElementById("postInput").value;

    if (text === "") {
        return;
    }

    const postDiv = document.createElement("div");

    postDiv.classList.add("post");

    postDiv.innerHTML = `
        <p>${text}</p>

        <button onclick="likePost(this)">
            ❤️ Like
        </button>

        <button onclick="commentPost(this)">
            💬 Comment
        </button>

        <button onclick="deletePost(this)">
            🗑️ Delete
        </button>
    `;

    document.getElementById("posts").prepend(postDiv);

    postCount++;

    document.getElementById("post-count").textContent = postCount;

    document.getElementById("postInput").value = "";
}

function likePost(button) {

    let likes = button.getAttribute("data-likes") || 0;

    likes++;

    button.setAttribute("data-likes", likes);

    button.textContent = `❤️ Like (${likes})`;
}

function commentPost(button) {

    const comment = prompt("Enter comment:");

    if (comment) {

        const p = document.createElement("p");

        p.textContent = "Comment: " + comment;

        button.parentElement.appendChild(p);
    }
}

function deletePost(button) {

    button.parentElement.remove();

    postCount--;

    document.getElementById("post-count").textContent = postCount;
}