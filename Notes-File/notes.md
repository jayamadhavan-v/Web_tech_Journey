
# HTML

**what is html**
* `html` stands for Hyper text markup language .
* it is used to create the structure of the web page .

**why it is called mark up language ?**

* html is not programming language because here we are not writing any logics.
* here we are creating structure of the web pages .

**what is the Hyper text ?**

* any text that contains link of the any other web pages is called as hyper text .

**structure of html**
````html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>
````

## `<html>` tag

* This is the `root tag` in  html document .
* what ever code we will write every thing should be inside this tag .

## `<head>` tag 

* This tag is used to provide the information about the document .

## `<title>` tag 
* it is used to provide the name of the document or page for  the webpage .
* In browser ,this name will be displayed in the tub .

````html
    <title>Document_name </title>

````

## `<meta>` tag  
* this is used to provide the some additional information like which character_set we are writing the code (or) which size device can display code .

## `<body>` tag 
* this tag is used to display all the tag contain on ui .
* we have the write all the html tags inside the `body tag `.

*21/09/2026*

## `<!DOCTYPE html>`
* it used to tell the version of the html .
* currently we are using the version 5 html5 .
  
## tags :

* tags are predefined words enclosed with angular bracket `<>`.
* there are 2 types tags.
````
    1.paired tags
    2.unpaired or self closing tag
````

## paired tag 

* here we are have both opening and closing tag .
````html
    <tagName >.........</tagName>

````
 *example :*
  h1,p,body etc...

## unpaired tags 
* these tags have only the opening tag ,these is no closing tag .

````html
    <tagName/>

````
*example :* 
input , meta ,br, img,etc..

## formatting tags 
* these tags are used to change the format or appearances of the text .

## `<b>` tag 
* this is used to make the text bold .

 
## `<strong>` tag 
* this tag is used to make the text bold .
* this tag is having the higher priority in the browser compare to the `<b>` tag .
  
## `<u>` tag 

* this tag is used to provide the underline for the text.

## `<ins>` tag 

* this tag is used to provide the underline for the text .

## `<i>` tag 

* this tag is used to make text in italic format.

## `<em>` tag 

* this tag is used to make the text italic format.
  
## `<mark>` tag 

* this tag is used to provide the highlight for the text content of the text in yellow color by default .

## `<q>` tag

* this tag is used tp provide the double qoute for the both side of the text or around the text . 

## `<sup>` tag 

* this tag is used to any text content to make as power of the another text .
  
## `<sub>` tag 

* this tag is used to any text content in based of the any other tag .
  
## `<del>` tag 
* this tag is used to strike the text .

## `<strike >` tag 
* this tag is used to strike the text .

## `<pre>` tag 
* this is called as pre formatting tag .
* inside this tag we write the content  like that only it will comes .
* here the font faamily mmonospace will be used . 

## heading  tag   

* heading tag used to provide the headline in the  web page .
* in this ,we have total 6 heading tag . (h1 to h6) .
* h1 having the largest size and h6 having the smallest size .

## paragraph tag.

* this tag is defined by `<p>`.
* it is used to write any text content in html .
* the size of the `<p>` is 16 px .

## element 

* element are the combination of tag and content .

````html
    <tagname > hi guys </tagname >
````
* In html there 3 types of element 

    1. block element
    2. inline  element
    3. inline block element 


## Inline level element 

* its will display in the same line .
* we can not provide the size (height and width ) .
* it will occupy only content area .

*example :_*
    i,b,del,etc..

## block level element 

* these element will be displaying in the nextline .
* here we can provide the size (height and width ).
* it will occupy the full width of the its parent element .

*example :_*
heading tag h1 to h6 ,p ,ect...

## Inline block level element 
* these element are combination of both inline and block .
* these element  display in same line but we can provide size (height and width ).

*example :_*
button,input,audio,video ,etc...

## Attributes 

* attributes are used to provide the additional or extra information to the tag .

* we should write the attributes in the opening tag .

*syntax*

    <tagName attribute_Name = "value "></tagName>

## `<img>` tag 

* this tag is used to add image in our web page .
* it is a inline block level element

**attributes**

*1.src*
* this is used to give the path of the image .


*2.alt* 
* this is used to provide the alternate message .
* if the image is not loading that time this message will be displayed .

*height and width*
* these attributes are used to resize the image .

## `<marquee>` tag

* this tag is used  to scroll the content on the webpage in any direction .
* by default the content will scroll from right to left .

**attributes**

*1.direction*
* it is used to define the direction of the scrolling 
* values are left, right, up, down .

*2.scrollamount* 
* this is used increase decrease the speed  .
* by default value is `b` .

*3.behaviour*
* here we can give the value as scroll alternate and slide  .

*4.loop*
* by using this we can define how many times the content should scroll .

*5.height and width*
* these attributes are used to resize the image .



## List tag in  html 

* list tag is used to group the related element together .

* In HTML we have the 3 types of List .

  1. **ordered List**
  2. **Unordered List**
  3. **description List**

### Ordered List
 
 * here all the element will be organized in particular order .
 * we have to create order list by using the `<ol> </ol>` tag 
 * inside that elements will be created by using the `<li> </li>` tag

 #### Attritudes

**types** 

* this attridutes is used to define the list style .
* by deafult value will be number
* we can provide the value as `a`,`A`,`I`,`1`

**start**

* it is used to specify the starting value of the list style .

**reverse**
* it is useed to display the list-style in reverse order.

```html
    <ol type="a" start="6" reversed>
            <li>java</li>
            <li>python</li>
            <li>sql</li>
    </ol>
```

``` output 
    f.java
    e.python
    d.sql
```

## unordered List 
* unordered list we can create by `<ul> </ul> `tag.
* Inside that we have to give `<li> </li>` tag.
* when we are creating this, by deafult it will give the bullet point s.

### attridute

**types**

* by default value is `disc`.
* we can give the `square`, `circle`, `none`.

```html

    <ul type ="circle">
        <li>one</li>
        <li>two</li>
        <li>three</li>
    </ul>

```

```output 

 hollow circle as the type 

    °one
    °two
    °three

```

### Description List 

* this list we can create by using the `<dl> </dl>` tag.
* inside this we can give `<dt></dt>` tag to provide the `description term`
* we have `<dd></dd>` tag , ait is called as `description definition ` used to provide the information  about the term .

````html
    <dl>
        <dt>HTML</dt>
        <dd>stands for the Hypertext markup language used to create the structure of the web page </dd>
    </dl>
````

````output
HTML
    stands for the hyper text markup language used to create the structure of the web page
````

## Hyber link 

* any content if tht contains link of any other webpage is called as the `hyperlink`
  
### what is anchor tag ?

* Anchor tag is by `<a></a>` .
* It is used to navigate from one page to another page  or in the same page from one section  to another section .
* it is *inline-block level* element .
  
## attitudes  

**href**

* href we have to provide the path of the page where we want to navigate .
  

**target**

* by default value is `-self` it will open in the same tab 
* if we want open in the new tab we have to give the value as `_blank`.

**title**
* it will display one message when we will hover the hyperlink content .
* that message we can define in the title attitude.
  
```html
    <a href="https://www.youtube.com/" target="_blank" title="link to youtube">
     Youtube
     </a>
```

## what is `<br>` tag

* this tag is used to break line , so that content will display in the nextLine.

## what is `<hr>`tag 

* it is used to create the horizontal line .
  

```html
    <p>
        hello everyone <br> how are you <hr>
    </p>
```

## `<iframe> ` tag : 
* it is used to add  some other page in our current page .
* `<iframe>` tag is **inline block level element**.
* we can add youtube video , google maps  by using this tag .

**Note**
* for the adding youtube video add map we should the use `embed link`

### attribute

**src**

* it is used to provide the path for iframe

**frameborder**
* this is used to provide  the outline `|` border around the content .
* by default is will be `0`

**width , height**

* it used to resize the content .

## `<audio>` tag 

* it is used to add the any audio file in our web page .

### Attributes 

**src**

* it used to provide the path of any audio file 

**controls**

* without this attributes audio will not visible on the webpage .
* if we provide the attributes, audio ui  will display on the webpage and we can play / pause / skip the audio 

**loop**
* it helps to the audio to play repeatedly 
  
**autoPlay**
* if we provide this attribudes our audio will start playing the whenever our web page will reload .

**muted**
* it will make the audio muted by default until we umMuted it .

```html
    <audio src="./audio/sampleAudio.mp3" controls loop autoPlay muted></audio>
```

## `<video>` tag 

* this is used to add or display the video in our webpage .
  
### Attributes 

**src**

* it used to provide the path of any audio file 

**controls**

* without this attributes audio will not visible on the webpage .
* if we provide the attributes, audio ui  will display on the webpage and we can play / pause / skip the audio 

**loop**
* it helps to the audio to play repeatedly 
  
**autoPlay**
* if we provide this attributes our audio will start playing the whenever our web page will reload .

**muted**
* it will make the audio muted by default until we umMuted it .

**Height and width**
* it used to resize the video .

**poster**
* it used to provide or add the poster for the video before play the video 

```html
    <video src="./video/sampleVideo.mkv" height="300" width="500" controls poster="./poster/poster_image.jpg"></video>
```

## table 
* table is the combination of rows and cols 
* in html for creating the table we ned to the `<table> </table>` tag .
* inside table for creating rows we need `<tr> </tr>` tag.
* inside the rows we have to give data ,for that we can use the `<th> </th>` and `<td> </td>` tag .
* to provide the title of ther table we can use the caption `<caption>` tag.

### attributes 

**border**
* used to provide the outline to the table .
**size(height and width )**
* used to resize the table
**cellspacing**
* used to provide the space between the cells (outside of the cell).

**cellpadding**
* used to provide the space inside the cells between the content and border.

### attributes of td and th tag 

**rowSpans**

* its is used to combine two or more than two two rows .

**colSpans**

* its is used to combine two or more than two two columns .

### -------------------------------------------------------------------------------------

* in table we have the some more tags like 

`<thread></thread>`
,`<tbody></tbody>`
,`<tfooter></tfooter>`

## CSS Cascading Style Sheets

----bending is there ----------------------------

### Pseudo Class Selector

#### 1. Hover
* when we will keep the our mouse cursor on the element that time this selector will change the css of the content .

#### 2. Active 
* when we will click on the element that time  it will apply this selector css .


#### 3.nth child 
* it is used to target any element by the child number .
* we can target all  the odd and even element also by using this selector .


````css
    ul li::nth-child(2n){
        it will target all the even list in the unordered list .
    }
     ul li::nth-child(2n+1){
        it will target all the odd list in the unordered list .
    }

````

#### 4.first child and last child 

* these selector are used to target the first and last child of any element

#### 5.focus 
* when we are focusing on any input or text-area tht time we can use this selector to change the css .

### Pseudo Element Selector
* for applying this selector we have to use double colons `::` .
  
  #### 1.first-Letter
    * it is used to target the first letter of the any text content .

    ````css
        div p::first-letter{
            font-size:1.2em;
        }
    ````
    #### 2.first-line

    * it is used to target the first line of the any text content .

    ````css
        div p::first-line{
            color :orange;
        }
    ````

    #### 3.selector 
    * when we are selecting any content on the webpage that time if we ccan want to apply some css we can use this selector .

    #### 4.before and after 
    * these selector are used to add the content from css before and after the selected element .

    **note** we should use `content` key here.

    ````css
        div > h1::after {
            content :"----";
            color : red ;
        }
    ````

    #### 5.marker 
    * it will used to target the list style .

    #### 6.placeholder
    * it used to target the placeholder inside input tag or text area tag .

## Attribute Selector 

* by using this selector we can target the element by their attributes .

*Syntax*

    tag name[attribute = "value"]
    {
        
    }

<!-- after a long gap  css notes still pending is there -->

### grid 

* it ids used to control the 2 dimensional layout tht means we can control both row and column 
* it will make the current element as grid container an their children as grid-items .

#### grid-container properties : 
* grid-template-row -- it is used to defined how many row needed and height aof each row
*  grid-template-column -- it is used to defined how many column needed and witch aof each column .
* justify-content -- it is used to control the horizontal axis 
* align - content == it is used to control grid cell in vertical axis 
* justify-items -- it is used to control the grid items in horizontal axis
* align-items -- it is used to control the grid items in vertical axis

### grid-items properties 
* grid-col  -- it is used to control the grid item in which row it should start and end.
* grid-row  -- it is used to control the grid item in which column it should start and end .

#### display : none 

* it will remove the element from the layout  tht means it will not a visible .
* it will not occupy the space .
* we can't intercat with it .

#### visiblity : hidden 

content will not be visible .it will 


<!-- i had issue in the postgreSqL
i will explain my issue and u get requirement to solve it 
"issue " i had create the schema in the database bby using the file method which means i wrote the code in the file and after i had execute it 
the problem i got is while running the file schema was created 
but in the database actually schema where not created in the database 
i had verify it by the pg admin and \dt command 
so how to solve it -->
