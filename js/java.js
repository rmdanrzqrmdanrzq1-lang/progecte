function grund (blk , wit){
  document.body.style.backgroundColor = blk;
  document.body.style.color = wit;
}

var students = [
  ['mohamed','Cairo','First',1234],
  ['ahmed','Giza','Second',2345],
  ['ali','Alexandria','Third',2347],
  ['rizq','Dakahila','Fourth',4587]
]

function show(){
  let output = "";
  for (let i = 0; i < students.length; i++){
    output += 
    `
      <tr>
        <td>${students[i][0]}</td>
        <td>${students[i][1]}</td>
        <td>${students[i][2]}</td>
        <td>${students[i][3]}</td>
      </tr>
    `;
  }
  document.getElementById('data').innerHTML = output;
}

show()

function adding(){
  document.getElementById('data').innerHTML = ""

  var nem = document.getElementById('nme').value;
  var adrs = document.getElementById('ads').value;
  var cls = document.getElementById('cul').value;
  var tle = document.getElementById('pon').value;

  var newestudnts = [nem, adrs, cls, tle];
  students.push(newestudnts);

  show()

  document.getElementById('nme').value = "";
  document.getElementById('ads').value = "";
  document.getElementById('cul').value = "";
  document.getElementById('pon').value = "";
}
