// !!! DO NOT MODIFY THE ENUM OF SEARCH TYPES !!!
const SortType = Object.freeze({ NUMBER: 0,FIRST_NAME: 1,LAST_AND_FIRST_NAME: 2,STATE: 3,MAJOR: 4,TEST_SCORE: 5,TEST_DATE: 6 });

// !!! DO NOT MODIFY THE STUDENT CLASS !!!
class Student {
        static array = [];
        constructor(number, firstName, lastName, state, major, testScore, testDate) {
                this.firstName = firstName;
                this.lastName = lastName;
                this.major = major;
                this.number = number;
                this.state = state;
                this.testDate = testDate;               
                this.testScore = parseInt(testScore);
        }
}

// !!! DO NOT MODIFY THE EVENT LISTENER FUNCTIONS !!!
document.getElementById("ArrowDown0").addEventListener("click", (event) => { sortArray(SortType.NUMBER, true); displayDataTable(); });
document.getElementById("ArrowDown1").addEventListener("click", (event) => { sortArray(SortType.FIRST_NAME, true); displayDataTable(); });
document.getElementById("ArrowDown2").addEventListener("click", (event) => { sortArray(SortType.LAST_AND_FIRST_NAME, true); displayDataTable(); });
document.getElementById("ArrowDown3").addEventListener("click", (event) => { sortArray(SortType.STATE, true); displayDataTable(); });
document.getElementById("ArrowDown4").addEventListener("click", (event) => { sortArray(SortType.MAJOR, true); displayDataTable(); });
document.getElementById("ArrowDown5").addEventListener("click", (event) => { sortArray(SortType.TEST_SCORE, true); displayDataTable(); });
document.getElementById("ArrowDown6").addEventListener("click", (event) => { sortArray(SortType.TEST_DATE, true); displayDataTable(); });
document.getElementById("ArrowUp0").addEventListener("click", (event) => { sortArray(SortType.NUMBER, false); displayDataTable(); });
document.getElementById("ArrowUp1").addEventListener("click", (event) => { sortArray(SortType.FIRST_NAME, false); displayDataTable(); });
document.getElementById("ArrowUp2").addEventListener("click", (event) => { sortArray(SortType.LAST_AND_FIRST_NAME, false); displayDataTable(); });
document.getElementById("ArrowUp3").addEventListener("click", (event) => { sortArray(SortType.STATE, false); displayDataTable(); });
document.getElementById("ArrowUp4").addEventListener("click", (event) => { sortArray(SortType.MAJOR, false); displayDataTable(); });
document.getElementById("ArrowUp5").addEventListener("click", (event) => { sortArray(SortType.TEST_SCORE, false); displayDataTable(); });
document.getElementById("ArrowUp6").addEventListener("click", (event) => { sortArray(SortType.TEST_DATE, false); displayDataTable(); });

document.getElementById("fileButton").addEventListener("click", (event) => { document.getElementById("inputFile").click(); });
document.getElementById("inputFile").addEventListener("change", (event) => { readInputFile(event.target.files[0]); });

document.getElementById("searchButton").addEventListener("click", (event) => { performSearch(); });
document.getElementById("searchType").addEventListener("change", (event) => { updateCondition(); });
document.getElementById("statisticsButton").addEventListener("click", (event) => { performStatistics(); });

// !!! DO NOT MODIFY THE clearDataTable() FUNCTION !!!
function clearDataTable() {
        let table = document.getElementById("dataTable");
        
        while(table.rows.length > 1) {
                table.deleteRow(-1);
        }
}

// !!! DO NOT MODIFY THE displayDataTable() FUNCTION !!!
function displayDataTable() {
        let table = document.getElementById("dataTable");
        
        clearDataTable();
        Student.array.forEach((student) => {
                insertRow(table, student);
        });
}

// !!! DO NOT MODIFY THE insertRow() FUNCTION !!!
function insertRow(table, student) {
        let row = table.insertRow(-1);

        (row.insertCell(-1)).innerHTML = student.number;
        (row.insertCell(-1)).innerHTML = student.firstName;
        (row.insertCell(-1)).innerHTML = student.lastName;
        (row.insertCell(-1)).innerHTML = student.state;
        (row.insertCell(-1)).innerHTML = student.major;
        (row.insertCell(-1)).innerHTML = student.testScore;
        (row.insertCell(-1)).innerHTML = student.testDate;
        row.cells[0].classList.add('center');
        row.cells[1].classList.add('left');
        row.cells[2].classList.add('left');
        row.cells[3].classList.add('center');
        row.cells[4].classList.add('center');
        row.cells[5].classList.add('center');
        row.cells[6].classList.add('center');
}

// !!! DO NOT MODIFY THE loadStudentData() FUNCTION !!!
function loadStudentData(content) {
        Student.array = []; // Create an empty array
        const records = content.split("\r\n"); // Break the file content into individual records
        
        records.forEach((record) => { // Take each record
                const values = record.split(','); // Break the record into individual values
                // Create a new student using the record values and add the student object to the array
                Student.array.push(new Student(...values));
        });
}

// !!! DO NOT MODIFY THE readInputFile() FUNCTION !!!
function readInputFile(file) {
        const reader = new FileReader();
        let contents;
        reader.addEventListener("load", () => {
                loadStudentData(reader.result);
                displayDataTable();
                resetForm();
        });

        reader.readAsText(file);
}

// !!! DO NOT MODIFY THE enableForm() FUNCTION !!!
function resetForm() {
        let elements = document.querySelectorAll("*");
        
        elements.forEach(element => {
                element.disabled = false;
        });
        
        elements = document.querySelectorAll("input[type='text']");
        elements.forEach(element => {
                element.value = "";
        });
        
        elements = document.querySelectorAll("select");
        elements.forEach(element => {
                element.selectedIndex = 0;
        });
}

/************************************************************************
 *                                                                      *
 * DO NOT MODIFY ANY OF THE JAVASCRIPT CODE PROVIDED ABOVE THIS MESSAGE *
 *                                                                      *
 ************************************************************************/ 

function calcMean(array)
{
 return calcSum(array) / array.length;
}

function calcMedian(array)
{
 let score = array.map(student => student.testScore);
    score.sort((a, b) => a - b);
    let mid = Math.floor(score.length / 2);

    if (score.length % 2 === 0) {
        return (score[mid - 1] + score[mid]) / 2;
    } else {
        return score[mid];
    }
}

function calcMode(array)
{
 let frequency = {};
    array.forEach(student => {
        let score = student.testScore;
        frequency[score] = (frequency[score] || 0) + 1;
    });

    let maxFrequency = 0;
    for (let score in frequency) {
        if (frequency[score] > maxFrequency) {
            maxFrequency = frequency[score];
        }
    }

    let modes = [];
    for (let score in frequency) {
        if (frequency[score] === maxFrequency) {
            modes.push((score));
        }
    }

    return modes.join(" ");
}

function calcStdDev(array)
{
 return Math.sqrt(calcVariance(array));
}


function calcSum(array)
{
 let sum = 0;
    for(let i = 0; i < array.length; i++) {
        sum += array[i].testScore;
    }
    return sum;
}

function calcVariance(array)
{
  let mean = calcMean(array);
    let variance = 0;
    for(let i = 0; i < array.length; i++) {
        variance += Math.pow(array[i].testScore - mean, 2);
    }
    return variance / array.length;
}

function findMax(array)
{
 let max = array[0].testScore;
    for(let i = 1; i < array.length; i++) {
        if(array[i].testScore > max) {
            max = array[i].testScore;
        }
    }
    return max;
}

function findMin(array)
{
 let min = array[0].testScore;
    for(let i = 1; i < array.length; i++) {
        if(array[i].testScore < min) {
            min = array[i].testScore;
        }
    }
    return min;
}


function performSearch() {
    const searchTypeSelect = document.getElementById("searchType");
    const searchConditionSelect = document.getElementById("searchCondition");
    const searchInput = document.getElementById("searchString");
    const table = document.getElementById("dataTable");

    const typeIndex = searchTypeSelect.selectedIndex;
    const conditionIndex = searchConditionSelect.selectedIndex;
    const typeText = searchTypeSelect.options[typeIndex].text;
    const conditionText = searchConditionSelect.options[conditionIndex].text;
    const searchString = searchInput.value;

    if (typeIndex === 0) {
    alert("Please select a Search Type.");
    return;
  }
    if (conditionIndex === 0) {
    alert("Please select a Search Condition.");
    return;
  }
    if (searchString === "") {
    alert("Please enter a Search String.");
    return;
  }


    clearDataTable();

    const results = Student.array.filter(student => {
        let fieldValue = "";
        switch (typeText) {
            case "U#":
                fieldValue = student.uNumber;
                break;
            case "First Name":
                fieldValue = student.firstName;
                break;
            case "Last Name":
                fieldValue = student.lastName;
                break;
            case "State":
                fieldValue = student.state;
                break;
            case "Major":
                fieldValue = student.major;
                break;
            case "Test Score":
                fieldValue = student.testScore;
                break;
            case "Test Date":
                fieldValue = student.testDate;
                break;
            default:
                return false;
        }

        const value = String(fieldValue).toLowerCase();
        const searchValue = searchString.toLowerCase();

        switch (conditionText) {
            case "Exact Match":
                return value === searchValue;
            case "Contains":
                return value.includes(searchValue);
            case "Equal To":
                return Number(value) === Number(searchValue);
            case "Less Than":
                return Number(value) < Number(searchValue);
            case "Greater Than":
                return Number(value) > Number(searchValue);
            default:
                return false;
            }
    });

    results.forEach(student => {
    insertRow(table, student);
  });

}

function performStatistics()
{
     const array = Student.array;

    document.getElementById("max").value = findMax(array).toFixed(2);
    document.getElementById("min").value = findMin(array).toFixed(2);
    document.getElementById("mean").value = calcMean(array).toFixed(2);
    document.getElementById("median").value = calcMedian(array).toFixed(2);
    document.getElementById("sum").value = calcSum(array).toFixed(2);
    document.getElementById("variance").value = calcVariance(array).toFixed(2);
    document.getElementById("stdDev").value = calcStdDev(array).toFixed(2);

    document.getElementById("mode").value = calcMode(array);
}


function sortArray(sortType, ascending = true) {
 Student.array.sort((a, b) => {
    let valueA, valueB;

    switch (sortType) {
      case SortType.NUMBER:
        valueA = a.uNumber;
        valueB = b.uNumber;
        break;

      case SortType.FIRST_NAME:
        valueA = a.firstName.toLowerCase();
        valueB = b.firstName.toLowerCase();
        break;

      case SortType.LAST_NAME_AND_FIRST_NAME:
        valueA = (a.lastName + a.firstName).toLowerCase();
        valueB = (b.lastName + b.firstName).toLowerCase();
        break;

      case SortType.STATE:
        valueA = a.state.toLowerCase();
        valueB = b.state.toLowerCase();
        break;

      case SortType.MAJOR:
        valueA = a.major.toLowerCase();
        valueB = b.major.toLowerCase();
        break;

      case SortType.TEST_SCORE:
        valueA = Number(a.testScore);
        valueB = Number(b.testScore);
        break;

      case SortType.TEST_DATE:
        valueA = new Date(a.testDate);
        valueB = new Date(b.testDate);
        break;

      default:
        return 0;
    }

    if (valueA < valueB) return ascending ? -1 : 1;
    if (valueA > valueB) return ascending ? 1 : -1;
    return 0;
  });

  clearDataTable();
  const table = document.getElementById("dataTable");
  Student.array.forEach(student => insertRow(table, student));
}

function updateCondition() {
 const searchTypeSelect = document.getElementById("searchType");
  const searchConditionSelect = document.getElementById("searchCondition");

  const selectedType = searchTypeSelect.options[searchTypeSelect.selectedIndex].text;
  for (let i = 0; i < searchConditionSelect.options.length; i++) {
  const option = searchConditionSelect.options[i];
  const conditionText = option.text;

  if (conditionText.includes("Select Condition")) {
      option.disabled = false;
      continue;
    }

    if (selectedType === "Test Score") {
      if (["Equal To", "Less Than", "Greater Than"].includes(conditionText)) {
        option.disabled = false;
      } else {
        option.disabled = true;
      }
    }

    else {
      if (["Exact Match", "Contains"].includes(conditionText)) {
        option.disabled = false;
      } else {
        option.disabled = true;
      }
    }
  }

  searchConditionSelect.selectedIndex = 0;
}
