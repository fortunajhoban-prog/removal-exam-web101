function isValidParentheses(str) {

    let stack = [];

    let pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    for (let i = 0; i < str.length; i++) {

        let current = str[i];

        if (
            current === "(" ||
            current === "{" ||
            current === "["
        ) {

            stack.push(current);

        } else {

            let top = stack.pop();

            if (top !== pairs[current]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

console.log(isValidParentheses("()"));
console.log(isValidParentheses("()[]{}"));
console.log(isValidParentheses("(]"));
console.log(isValidParentheses("([)]"));
console.log(isValidParentheses("{[]}"));