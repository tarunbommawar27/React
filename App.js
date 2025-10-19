//     <div id = "Parent">
//     <div id = "child">
//         <h1>I am a h1 tag</h1>
//     </div>
// </div>
      
      const Parent = React.createElement(
        "div", 
        {id: "Parent"}, 
        [
            React.createElement(
            "div", 
            {id: "child1"}, 
            [
             React.createElement("h1", {}, "I am a h1 tag"),
             React.createElement("h2", {}, "I am an h2 tag")
            ]
        ),

            React.createElement(
            "div", 
            {id: "child2"}, 
            [
             React.createElement("h1", {}, "I am a h3 tag"),
             React.createElement("h2", {}, "I am an h4 tag")
            ]
        )
        ]
    );
      
      
      
    console.log(Parent);

      const root = ReactDOM.createRoot(document.getElementById("root"));

      root.render(Parent);