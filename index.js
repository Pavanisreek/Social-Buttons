const Button = (props) => {
  //  Write your code here.
  let { className, name } = props;
  return <button className={`button ${className}`}>{name}</button>;
};

const element = (
  //  Write your code here.
  <div className="con1">
    <h1 className="head">Social Buttons</h1>
    <div className="con2">
      <Button className="but-like" name="Like" />
      <Button className="but-comment" name="Comment" />
      <Button className="but-share" name="Share" />
    </div>
  </div>
);

ReactDOM.render(element, document.getElementById("root"));
