var boxes = document.getElementsByClassName("box");
var turn = "X";
var data = ["", "", "", "", "", "", "", "", ""];
var over = false;

function clickBox(i) {

    if (data[i] != "" || over == true) {
        return;
    }

    data[i] = turn;
    boxes[i].innerHTML = turn;

    check();

    if (turn == "X") {
        turn = "O";
    } else {
        turn = "X";
    }

    if (!over) {
        document.getElementById("msg").innerHTML = "Turn: " + turn;
    }
}

function check() {

    var win = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for (var i = 0; i < win.length; i++) {

        var a = win[i][0];
        var b = win[i][1];
        var c = win[i][2];

        if (data[a] != "" && data[a] == data[b] && data[a] == data[c]) {
            document.getElementById("msg").innerHTML = turn + " wins";
            over = true;
            return;
        }
    }

    var filled = true;

    for (var i = 0; i < data.length; i++) {
        if (data[i] == "") {
            filled = false;
        }
    }

    if (filled == true) {
        document.getElementById("msg").innerHTML = "Draw";
        over = true;
    }
}

function resetGame() {

    for (var i = 0; i < boxes.length; i++) {
        boxes[i].innerHTML = "";
    }

    data = ["", "", "", "", "", "", "", "", ""];
    turn = "X";
    over = false;

    document.getElementById("msg").innerHTML = "Turn: X";
}