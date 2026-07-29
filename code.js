onEvent("screen1", "click", function( ) {
  onEvent("KIDS", "click", function( ) {
    setProperty("KIDS", "text", "Yes");
    setProperty("KIDS", "text", "No");
    setProperty("KIDS", "width", 100);
  });
  onEvent("text_input1", "click", function( ) {
    
  });
  onEvent("text_input2", "click", function( ) {
    
  });
  onEvent("button1", "click", function( ) {
    setScreen("screen2");
    setProperty("button1", "width", 100);
  });
});
onEvent("text_input10", "click", function( ) {
  
});
onEvent("button2", "click", function( ) {
  setScreen("screen3");
  setProperty("button2", "width", 100);
});
onEvent("button3", "click", function( ) {
  setScreen("screen4");
  setProperty("button3", "width", 100);
});
onEvent("button4", "click", function( ) {
  setScreen("screen1");
  setProperty("button4", "width", 100);
});
onEvent("button5", "click", function( ) {
  setScreen("screen2");
  setProperty("button5", "width", 100);
});
onEvent("button9", "click", function( ) {
  setScreen("screen5");
  setProperty("button9", "width", 100);
});
onEvent("button7", "click", function( ) {
  setScreen("screen1");
  setProperty("button7", "width", 100);
});
