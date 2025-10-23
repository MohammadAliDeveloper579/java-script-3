// Js ass 3

var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br><br>");
   


document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");




document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");




document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// part 2



 
    // Given: English marks
    var engTotal = 100;
    var engObtained = 54;

    // Taking input from user for other subjects
    var mathObtained = +prompt("Enter obtained marks for Math (out of 100):");
   

    // Total marks per subject
    var mathTotal = 100;
    var urduTotal = 100;

    //  totals
    var totalMarks = engTotal + mathTotal ;
    var totalObtained = engObtained + mathObtained ;
    var percentage = (totalObtained / totalMarks) * 100;

    //  results 
    document.write("<table border='1' cellpadding='5' cellspacing='0'>");
    document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
    document.write("<tr><td>English</td><td>" + engTotal + "</td><td>" + engObtained + "</td><td>" + (engObtained/engTotal*100).toFixed(0) + "%</td></tr>");
    document.write("<tr><td>Math</td><td>" + mathTotal + "</td><td>" + mathObtained + "</td><td>" + (mathObtained/mathTotal*100).toFixed(0) + "%</td></tr>");
    document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(0) + "%</th></tr>");
    document.write("</table>");



