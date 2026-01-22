var footerchange = document.getElementsByTagName("footer")[0];
var clickCount = 1;

var eventFooter = function(event) 
    {
        console.log("Clique");
        console.log("Clic numéro " + clickCount); 
        clickCount += 1;
    };

footerchange.addEventListener("click", eventFooter);

// hamburger

var hamburger = document.getElementsByClassName("navbar-toggler-icon")[0];
var navbar = document.getElementById("navbarHeader");

var eventHamburger = function(event)
    {
        navbar.classList.toggle("collapse");
    }

hamburger.addEventListener("click", eventHamburger);

// edit première card

var editButton1 = document.getElementsByClassName("btn btn-sm btn-outline-secondary")[0];
var cardText1 = document.getElementsByClassName("card-text")[0];

var eventEdit1 = function(event)
    {
        cardText1.style.color = "red";
    }

editButton1.addEventListener("click", eventEdit1);

// edit deuxième card

var editButton2 = document.getElementsByClassName("btn btn-sm btn-outline-secondary")[1];
var cardText2 = document.getElementsByClassName("card-text")[1];

var eventEdit2 = function(event)
    {
        if (cardText2.style.color === "green")
        {
            cardText2.style.color = "";
        }
        else
        {
            cardText2.style.color = "green";
        }
    }

editButton2.addEventListener("click", eventEdit2);

// double click navbar

var navbarDouble = document.getElementsByClassName("navbar")[0];

var eventNavbar = function(event)
    {
        document.head.getElementsByTagName("link")[0].disabled = !document.head.getElementsByTagName("link")[0].disabled;
    }

navbarDouble.addEventListener("dblclick", eventNavbar);

// view première card

var viewButton1 = document.getElementsByClassName("btn btn-sm btn-success")[0];
var cardImage1 = document.getElementsByClassName("card-img-top")[0];
var cardText1 = document.getElementsByClassName("card-text")[0];

var eventView1 = function(event)
    {
        if (cardText1.style.display === "none")
        {
            cardText1.style.display = "";
            cardImage1.style.width = "100%";
        }
        else
        {
            cardText1.style.display = "none";
            cardImage1.style.width = "20%";
        }
    }

viewButton1.addEventListener("mouseover", eventView1);

// view deuxième card

var viewButton2 = document.getElementsByClassName("btn btn-sm btn-success")[1];
var cardImage2 = document.getElementsByClassName("card-img-top")[1];
var cardText2 = document.getElementsByClassName("card-text")[1];

var eventView2 = function(event)
    {
        if (cardText2.style.display === "none")
        {
            cardText2.style.display = "";
            cardImage2.style.width = "100%";
        }
        else
        {
            cardText2.style.display = "none";
            cardImage2.style.width = "20%";
        }
    }

viewButton2.addEventListener("mouseover", eventView2);

// dernière carte au début

var moveLastToFirst = document.getElementsByClassName("btn btn-secondary my-2")[0];
var cardContainer = document.getElementsByClassName("album py-5 bg-light")[0].getElementsByClassName("row")[0];

var eventMoveLastToFirst = function(event)
    {
        var lastCard = cardContainer.lastElementChild;
        cardContainer.insertBefore(lastCard, cardContainer.firstElementChild);
    }

moveLastToFirst.addEventListener("click", eventMoveLastToFirst);

// premiére carte à la fin

var moveFirstToLast = document.getElementsByClassName("btn btn-secondary my-2")[1];

var eventMoveFirstToLast = function(event)
    {
        var firstCard = cardContainer.firstElementChild;
        cardContainer.appendChild(firstCard);
    }

moveFirstToLast.addEventListener("click", eventMoveFirstToLast);