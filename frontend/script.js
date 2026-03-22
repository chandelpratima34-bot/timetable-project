function getSchedule() {
  const name = document.getElementById("name").value;

  fetch(`http://localhost:3000/api/schedule/${name}`)
    .then(res => res.json())
    .then(data => {

      let output = "<table border='1' style='margin:auto; margin-top:20px'>";
      output += "<tr><th>Day</th><th>Subject</th><th>Time</th></tr>";

      data.forEach(item => {
        output += `
          <tr>
            <td>${item.day}</td>
            <td>${item.subject}</td>
            <td>${item.time}</td>
          </tr>
        `;
      });

      output += "</table>";

      document.getElementById("result").innerHTML = output;
    })
    .catch(err => console.log(err));
}
function sendWhatsApp() {
  const name = document.getElementById("name").value;

  fetch(`http://localhost:3000/send-whatsapp/${name}`)
    .then(res => res.text())
    .then(data => {
      alert(data);
    })
    .catch(err => console.log(err));
}