import { it, expect } from "vitest";
import dedent from "dedent";

import { processMDAST } from "./util/index.js";

const fixture = dedent`
  :

   :
    :
  js
   js
  js:
   js:
  js :
   js :
  js:title
  js :title
  js: title
  js : title
  js{1,2}
  js {1,2}
  js { 1, 2  }
  js{ 1, 2}
  js{1 ,2}
  js{1 , 2 }
  js:title{1,2}
  js:title{ 1,2}
  js:title{1, 2  }
  js:title {1,2}
  js:title {1, 2  }
  js:title { 1, 2  }
  js :title{1,2}
  js :title{1 ,2 }
  js :title {1,2}
  js :title { 1 , 2 }
  js: title{1,2}
  js: title{1 ,2 }
  js: title {1,2}
  js: title { 1 , 2 }
  js : title{1,2}
  js : title{1 ,2 }
  js : title {1,2}
  js : title { 1 , 2 }
  js:title{1,2}showLineNumbers=8
  js:title{1,2} showlinenumbers
  js:title {1,2} show-line-numbers
  js:title { 1, 2} showLineNumbers
  js:title {1, 2}showlinenumbers
  js:{1,2}show-line-numbers
  js:{1,2} showLineNumbers
  js: {1,2} showlinenumbers
  js: { 1, 2} show-line-numbers
  js: {1, 2}showLineNumbers
  js :{1,2}showlinenumbers
  js :{1,2} show-line-numbers
  js : {1,2} noLineNumbers
  js : { 1, 2} nolinenumbers
  js : {1, 2}no-line-numbers
  js{1,2}noLineNumbers
  js{1,2} nolinenumbers
  js {1,2} no-line-numbers
  js { 1, 2} showLineNumbers
  js {1, 2}showLineNumbers
  js:no-line-numbers{1,2}
  js: showLineNumbers{1,2}
  js :showLineNumbers{1,2}
  js : showLineNumbers{1,2}
  js showLineNumbers {1,2}
  js showLineNumbers {1 , 2 }
  js:title showLineNumbers {1 , 2 }
  js :title showLineNumbers {1 , 2 }
  js : title showLineNumbers {1 , 2 }
  js :showLineNumbers {1 , 2 }
  js : showLineNumbers {1 , 2 }
  noLineNumbers{1,2}
  nolinenumbers {1 , 2 }
  {1,2}showLineNumbers
  {1 , 2}showLineNumbers
  showLineNumbers=8{1,2}:title
  showlinenumbers{1,2} : title
  show-line-numbers {1 , 2 }:title
  showLineNumbers {1 , 2 } :title
  {1,2}showLineNumbers=8:title
  {1,2}noLineNumbers : title
  {1 , 2}showLineNumbers:title
  {1, 2}showLineNumbers :  title
  js:long@title@with@space{1,2}showLineNumbers
  js:long@title@with@space {1,2} showLineNumbers
  js https://example.com/app.js
  js title="Note: x"
  js:app.js https://example.com/app.js
`;

it("parses the language, title and meta correctly", async () => {
  const result = fixture.split("\n").map((input) => ({
    _____: input,
    ...processMDAST("```" + input + "\n```", {
      tokenForSpaceInTitle: "@",
    }),
  }));

  expect(result).toMatchInlineSnapshot(`
    [
      {
        "_____": ":",
        "_lang": null,
        "_meta": null,
        "title": null,
      },
      {
        "_____": "",
        "_lang": null,
        "_meta": null,
        "title": null,
      },
      {
        "_____": " :",
        "_lang": null,
        "_meta": null,
        "title": null,
      },
      {
        "_____": "  :",
        "_lang": null,
        "_meta": null,
        "title": null,
      },
      {
        "_____": "js",
        "_lang": "js",
        "_meta": null,
        "title": null,
      },
      {
        "_____": " js",
        "_lang": "js",
        "_meta": null,
        "title": null,
      },
      {
        "_____": "js:",
        "_lang": "js",
        "_meta": null,
        "title": null,
      },
      {
        "_____": " js:",
        "_lang": "js",
        "_meta": null,
        "title": null,
      },
      {
        "_____": "js :",
        "_lang": "js",
        "_meta": ":",
        "title": null,
      },
      {
        "_____": " js :",
        "_lang": "js",
        "_meta": ":",
        "title": null,
      },
      {
        "_____": "js:title",
        "_lang": "js",
        "_meta": null,
        "title": "title",
      },
      {
        "_____": "js :title",
        "_lang": "js",
        "_meta": ":title",
        "title": null,
      },
      {
        "_____": "js: title",
        "_lang": "js",
        "_meta": "title",
        "title": null,
      },
      {
        "_____": "js : title",
        "_lang": "js",
        "_meta": ": title",
        "title": null,
      },
      {
        "_____": "js{1,2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": null,
      },
      {
        "_____": "js {1,2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": null,
      },
      {
        "_____": "js { 1, 2  }",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": null,
      },
      {
        "_____": "js{ 1, 2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": null,
      },
      {
        "_____": "js{1 ,2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": null,
      },
      {
        "_____": "js{1 , 2 }",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": null,
      },
      {
        "_____": "js:title{1,2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": "title",
      },
      {
        "_____": "js:title{ 1,2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": "title",
      },
      {
        "_____": "js:title{1, 2  }",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": "title",
      },
      {
        "_____": "js:title {1,2}",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": "title",
      },
      {
        "_____": "js:title {1, 2  }",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": "title",
      },
      {
        "_____": "js:title { 1, 2  }",
        "_lang": "js",
        "_meta": "{1,2}",
        "title": "title",
      },
      {
        "_____": "js :title{1,2}",
        "_lang": "js",
        "_meta": ":title {1,2}",
        "title": null,
      },
      {
        "_____": "js :title{1 ,2 }",
        "_lang": "js",
        "_meta": ":title {1,2}",
        "title": null,
      },
      {
        "_____": "js :title {1,2}",
        "_lang": "js",
        "_meta": ":title {1,2}",
        "title": null,
      },
      {
        "_____": "js :title { 1 , 2 }",
        "_lang": "js",
        "_meta": ":title {1,2}",
        "title": null,
      },
      {
        "_____": "js: title{1,2}",
        "_lang": "js",
        "_meta": "title {1,2}",
        "title": null,
      },
      {
        "_____": "js: title{1 ,2 }",
        "_lang": "js",
        "_meta": "title {1,2}",
        "title": null,
      },
      {
        "_____": "js: title {1,2}",
        "_lang": "js",
        "_meta": "title {1,2}",
        "title": null,
      },
      {
        "_____": "js: title { 1 , 2 }",
        "_lang": "js",
        "_meta": "title {1,2}",
        "title": null,
      },
      {
        "_____": "js : title{1,2}",
        "_lang": "js",
        "_meta": ": title {1,2}",
        "title": null,
      },
      {
        "_____": "js : title{1 ,2 }",
        "_lang": "js",
        "_meta": ": title {1,2}",
        "title": null,
      },
      {
        "_____": "js : title {1,2}",
        "_lang": "js",
        "_meta": ": title {1,2}",
        "title": null,
      },
      {
        "_____": "js : title { 1 , 2 }",
        "_lang": "js",
        "_meta": ": title {1,2}",
        "title": null,
      },
      {
        "_____": "js:title{1,2}showLineNumbers=8",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers=8",
        "title": "title",
      },
      {
        "_____": "js:title{1,2} showlinenumbers",
        "_lang": "js",
        "_meta": "{1,2} showlinenumbers",
        "title": "title",
      },
      {
        "_____": "js:title {1,2} show-line-numbers",
        "_lang": "js",
        "_meta": "{1,2} show-line-numbers",
        "title": "title",
      },
      {
        "_____": "js:title { 1, 2} showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": "title",
      },
      {
        "_____": "js:title {1, 2}showlinenumbers",
        "_lang": "js",
        "_meta": "{1,2} showlinenumbers",
        "title": "title",
      },
      {
        "_____": "js:{1,2}show-line-numbers",
        "_lang": "js",
        "_meta": "{1,2} show-line-numbers",
        "title": null,
      },
      {
        "_____": "js:{1,2} showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": null,
      },
      {
        "_____": "js: {1,2} showlinenumbers",
        "_lang": "js",
        "_meta": "{1,2} showlinenumbers",
        "title": null,
      },
      {
        "_____": "js: { 1, 2} show-line-numbers",
        "_lang": "js",
        "_meta": "{1,2} show-line-numbers",
        "title": null,
      },
      {
        "_____": "js: {1, 2}showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": null,
      },
      {
        "_____": "js :{1,2}showlinenumbers",
        "_lang": "js",
        "_meta": ": {1,2} showlinenumbers",
        "title": null,
      },
      {
        "_____": "js :{1,2} show-line-numbers",
        "_lang": "js",
        "_meta": ": {1,2} show-line-numbers",
        "title": null,
      },
      {
        "_____": "js : {1,2} noLineNumbers",
        "_lang": "js",
        "_meta": ": {1,2} noLineNumbers",
        "title": null,
      },
      {
        "_____": "js : { 1, 2} nolinenumbers",
        "_lang": "js",
        "_meta": ": {1,2} nolinenumbers",
        "title": null,
      },
      {
        "_____": "js : {1, 2}no-line-numbers",
        "_lang": "js",
        "_meta": ": {1,2} no-line-numbers",
        "title": null,
      },
      {
        "_____": "js{1,2}noLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} noLineNumbers",
        "title": null,
      },
      {
        "_____": "js{1,2} nolinenumbers",
        "_lang": "js",
        "_meta": "{1,2} nolinenumbers",
        "title": null,
      },
      {
        "_____": "js {1,2} no-line-numbers",
        "_lang": "js",
        "_meta": "{1,2} no-line-numbers",
        "title": null,
      },
      {
        "_____": "js { 1, 2} showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": null,
      },
      {
        "_____": "js {1, 2}showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": null,
      },
      {
        "_____": "js:no-line-numbers{1,2}",
        "_lang": "js",
        "_meta": "{1,2} no-line-numbers",
        "title": null,
      },
      {
        "_____": "js: showLineNumbers{1,2}",
        "_lang": "js",
        "_meta": "showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js :showLineNumbers{1,2}",
        "_lang": "js",
        "_meta": ":showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js : showLineNumbers{1,2}",
        "_lang": "js",
        "_meta": ": showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js showLineNumbers {1,2}",
        "_lang": "js",
        "_meta": "showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js showLineNumbers {1 , 2 }",
        "_lang": "js",
        "_meta": "showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js:title showLineNumbers {1 , 2 }",
        "_lang": "js",
        "_meta": "showLineNumbers {1,2}",
        "title": "title",
      },
      {
        "_____": "js :title showLineNumbers {1 , 2 }",
        "_lang": "js",
        "_meta": ":title showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js : title showLineNumbers {1 , 2 }",
        "_lang": "js",
        "_meta": ": title showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js :showLineNumbers {1 , 2 }",
        "_lang": "js",
        "_meta": ":showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "js : showLineNumbers {1 , 2 }",
        "_lang": "js",
        "_meta": ": showLineNumbers {1,2}",
        "title": null,
      },
      {
        "_____": "noLineNumbers{1,2}",
        "_lang": null,
        "_meta": "{1,2} noLineNumbers",
        "title": null,
      },
      {
        "_____": "nolinenumbers {1 , 2 }",
        "_lang": null,
        "_meta": "{1,2} nolinenumbers",
        "title": null,
      },
      {
        "_____": "{1,2}showLineNumbers",
        "_lang": null,
        "_meta": "{1,2} showLineNumbers",
        "title": null,
      },
      {
        "_____": "{1 , 2}showLineNumbers",
        "_lang": null,
        "_meta": "{1,2} showLineNumbers",
        "title": null,
      },
      {
        "_____": "showLineNumbers=8{1,2}:title",
        "_lang": null,
        "_meta": "{1,2} showLineNumbers=8",
        "title": "title",
      },
      {
        "_____": "showlinenumbers{1,2} : title",
        "_lang": null,
        "_meta": "{1,2} : title showlinenumbers",
        "title": null,
      },
      {
        "_____": "show-line-numbers {1 , 2 }:title",
        "_lang": null,
        "_meta": "{1,2} :title show-line-numbers",
        "title": null,
      },
      {
        "_____": "showLineNumbers {1 , 2 } :title",
        "_lang": null,
        "_meta": "{1,2} :title showLineNumbers",
        "title": null,
      },
      {
        "_____": "{1,2}showLineNumbers=8:title",
        "_lang": null,
        "_meta": "{1,2} showLineNumbers=8",
        "title": "title",
      },
      {
        "_____": "{1,2}noLineNumbers : title",
        "_lang": null,
        "_meta": "{1,2} : title noLineNumbers",
        "title": null,
      },
      {
        "_____": "{1 , 2}showLineNumbers:title",
        "_lang": null,
        "_meta": "{1,2} showLineNumbers:title",
        "title": null,
      },
      {
        "_____": "{1, 2}showLineNumbers :  title",
        "_lang": null,
        "_meta": "{1,2} showLineNumbers : title",
        "title": null,
      },
      {
        "_____": "js:long@title@with@space{1,2}showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": "long title with space",
      },
      {
        "_____": "js:long@title@with@space {1,2} showLineNumbers",
        "_lang": "js",
        "_meta": "{1,2} showLineNumbers",
        "title": "long title with space",
      },
      {
        "_____": "js https://example.com/app.js",
        "_lang": "js",
        "_meta": "https://example.com/app.js",
        "title": null,
      },
      {
        "_____": "js title="Note: x"",
        "_lang": "js",
        "_meta": "title="Note: x"",
        "title": null,
      },
      {
        "_____": "js:app.js https://example.com/app.js",
        "_lang": "js",
        "_meta": "https://example.com/app.js",
        "title": "app.js",
      },
    ]
  `);
});
