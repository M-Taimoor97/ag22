// New Assignment  
//Q1

var num=13;
num+=9;
alert(num);

// Question 2

var num=13;
num-=9;
alert(num);

var num=13;
num*=9;
alert(num);


var num=13;
num/=9;
alert(num);

var num=13;
num%=9;
alert(num);

// question 3

var variable;
num=variable;
alert(num);

var num=3;
num=3;
alert(num);

var num=3;
num+=1;
alert(num);

var num=4;
num+=7;
alert(num);

var num=11;
num-=1;
alert(num);

var num=10;
num/=3;
alert(num);

// question 4

var num=600;
num*=5;
alert(num);
document.write(" <br> <br> Total cost to buy 5 ticket  to a movie in 3000 PKR");

//q5

document.write(" <br> <br> 4*1=4 <br> 4*2=8 <br> 4*3=12 <br> 4*4=16 <br> 4*5=20 <br> 4*6=24 <br> 4*7=28 <br> 4*8=32 <br> 4*9=36 <br> 4*10=40")

//q6

var celsius=12;
var fahrenheiResult=((12*9/5)+32);
alert(fahrenheiResult);
document.write(" <br> <br> 12C is 53.6C ");

var fahrenhet=68;
var celsiusResult=((68-32)*5/9);
alert(celsiusResult);
document.write("<br> <br> 68F is 20C");

//Q7
 var PriceOfItem1=540;
 var priceOfItem2=120;
 var OrderQtyOfItem1=3;
 var OrderQtyOfItem2=6;
 var shipingCharges=290;

var num=540;
num*=3;
alert(num);

var num=120;
num*=6;
alert(num); 

var num=290;
num*=1;
alert(num);

var totalCost=((PriceOfItem1 * OrderQtyOfItem1 )+ (priceOfItem2 * OrderQtyOfItem2)) + shipingCharges;
alert("Total cost of order is "  +   totalCost);

document.write("<h1>Shopping cart</h1>  <br>    Price of item 1=540 <br>  priceOfItem2=120 <br>  OrderQtyOfItem1=3; <br> OrderQtyOfItem2=6 <br> <br> shipingCharges=290 <br> <br> Total cost of order is 2630" )

//Q8 

 var englishMarks=77;
 var mathMarks=64;
var physicMarks=81;
 
alert(englishMarks + mathMarks + physicMarks);

var TotalMarks=300;
var ObtainMarks=222;

alert(ObtainMarks / TotalMarks * 100);

document.write("<h1>MarkSheet</h1>    <br>  Total Marks=300  <br> Obtain Marks=222  <br> Percentage=74%" )

//q9
var Usdollar=73;
var SaudiRiyal=65;
var Pkr=2;
 
alert(Pkr*SaudiRiyal);
alert(Pkr*Usdollar);
document.write(" <h1>Currency in Pkr</h1> <br> Total currency is: 276 ")

//q10
var myNumber=7;
myNumber+=5;
alert(12*10/2);

// alert(myNumber*10/2);
document.write(" <br> <h1>Q 10</h1> <br> The final result is" +(myNumber + 5)*10/2);

//q11
var currentageyear=2026;
currentageyear-=1997;
alert(currentageyear);
var currentageyear=29;
currentageyear-=1;
alert(currentageyear);
var currentageyear=28;
currentageyear+=4;
alert(currentageyear);
document.write("<br> <h1> The Age claculator </h1> <br> Current year 2026 <br> Birth Year 1997 <br> They are either 29 or 28 or 32 year old.")

//Q12
var radius=12;
var Cc=2*3.142;
alert(radius*Cc);

var Areaofcircle=3.142;
Areaofcircle*=12*12;
alert(Areaofcircle);
document.write("<br> <h1>The Geometrizer:</h1> <br> Radius of a Circle is : 12. <br> The circumferance is 75.408.  <br>  The area  is: 452.448.")

//q13
var ValueisA;

var ThevalueAis=10;
 ThevalueAis+=1;
 alert(ThevalueAis);
var ThevalueAis=11;
ThevalueAis+=1;
alert(ThevalueAis);
var ThevalueAis=12;
ThevalueAis-=1;
alert(ThevalueAis);
var ThevalueAis=11;
ThevalueAis-=1;
alert(ThevalueAis);
document.write("<br> The Value of is 10 <br> The value of ++a is 11 <br>Now The value of ++a is 11 <br> The value of ++a is 11 <br> Now The value of ++a is 12 <br>The value of --a is 11 <br>Now The value of --a is 11 <br> The value of a-- is 11 <br> Now the value of --a is 10" )

//q14  samajh ni aya

var a=2, b=1;
var result = --a - --b + ++b +b--;
document.write("a is " + a + "<br>");
document.write("b is "+ b + "<br>");
document.write("result is "+ result);

//q15
var Favouitsnack="Desi item";
alert(Favouitsnack);
var daduage="77";
alert(daduage);
var Maximumage="85";
alert(Maximumage);
var amount="3";
alert(3);
// var daduage=85;
// daduage-=77;
// alert(daduage);
var remainingYears = Maximumage - daduage;
alert(remainingYears);
  var totalNeeded = remainingYears * 365 * amount;
  alert(totalNeeded);
  document.write("<h1>The Lifetime Supply Calculator</h1> <br> Fovriout Snack = Desiitem <br> Daduage = 77 <br> Maximumage = 85 <br> Amount = 3 <br> <br> <b>You Will need desiitem to last until the ripe old age 85</b>");