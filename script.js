async function summarize() {
    const text = document.getElementById("inputText").value;
    const apiKey = "AIzaSyAyo2SC-iJuFDqeE-OWiTtWBe38TXzmwts";

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Ringkas teks berikut dalam 3 kalimat:\n\n${text}`
                }]
            }]
        })
    });

    const result = await response.json();
    console.log(result);

    if (result.candidates) {
        document.getElementById("output").innerText =
            result.candidates[0].content.parts[0].text;
    } else {
        document.getElementById("output").innerText =
            "Terjadi kesalahan: " + JSON.stringify(result);
    }
}
