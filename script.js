let dark=true;

let editor=CodeMirror.fromTextArea(
document.getElementById("editor"),
{
mode:"text/html",
theme:"dracula",
lineNumbers:true,
autoCloseTags:true
}
);

editor.setValue(`<!DOCTYPE html>
<html>
<head>
<style>
body{
font-family:Arial;
text-align:center;
}
h1{
color:blue;
}
</style>
</head>

<body>

<h1>Hello World</h1>

<p>Welcome to Collaborative Code Editor</p>

</body>
</html>`);

editor.on("change",updatePreview);

function updatePreview(){

let preview=document.getElementById("preview");

preview.srcdoc=editor.getValue();

}

updatePreview();

function changeTheme(){

if(dark){

editor.setOption("theme","default");

dark=false;

}
else{

editor.setOption("theme","dracula");

dark=true;

}

}

function clearEditor(){

editor.setValue("");

}

function downloadCode(){

let code=editor.getValue();

let blob=new Blob([code],
{type:"text/html"});

let a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download="code.html";

a.click();

}