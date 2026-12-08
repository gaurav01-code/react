
// custom react
/*const React = {
    createElement: function(tag, attribute, children) {
        const element = document.createElement(tag);
        element.textContent = children;

        // element.className = attribute.className;
        // element.id = attribute.id

        for (const key in attribute) {
            if (key === 'style') {
                Object.assign(element.style, attribute.style);
            }
            else {
                element[key] = attribute[key];
            }
        }

        return element;
    }
}

// function createElement(tag,attribute,children) {
//     const element = document.createElement(tag);
//     element.textContent = children
//     // element.className = attribute.className;
//     // element.id = attribute.id
//     for (const key in attribute) {
//         if (key === 'style') {
//             Object.assign(element.style, attribute.style)
//         }
//         else element[key] = attribute[key]
//     }

//     return element
// }

const ReactDOM = {
    render: function(element, container) {
        container.append(element);
    }
};*/

// Creating elements using custom React
const element1 = React.createElement("h1",
    {
        className: 'element',
        id: 'first'
    },
    "Hello, HCL Coders"
);

const element3 = React.createElement("h2", {
    className: 'element',
    id: 'third',
    style: {
        fontSize: "100px",
        backgroundColor: "green",
        color: "brown"
    }
}, "Hello, This is element3");

// const element1 = document.createElement('h1');

// element1.textContent = 'Hello, HCL Coders';
// element1.className = 'element';
// element1.id = 'first';

// element1.style.fontSize = '30px';
// element1.style.backgroundColor = 'green';
// element1.style.color = 'blue';

const element2 = document.createElement('h2');

element2.textContent = 'React Class Started';
element2.className = 'element';
element2.id = 'second';

element2.style.fontSize = '50px';
element2.style.backgroundColor = 'pink';
element2.style.color = 'green';

const root = document.getElementById('root');

// Rendering elements using ReactDOM
ReactDOM.render(element1, root);
ReactDOM.render(element2, root);
//ReactDOM.render(element3, root);

//root.append(element1);
//root.append(element2);
//root.append(element3);
