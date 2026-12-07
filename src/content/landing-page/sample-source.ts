export const sampleSource = `suppose votingAge -> 18;
suppose name -> "john", suppose age -> 10;

if(age < 15)
    print(name, "cannot vote");
otherwiseIf(age < votingAge)
    print(name, "should vote soon");
otherwise
    print(name, "can vote");

suppose templateLiteral -> 'hello \${name}';
print(templateLiteral);

suppose myObject -> {name: "john", age: 21};
suppose myArray -> [1,2,3];
suppose myNestedArray -> [1,2,3, {name: "bob"}, ["x", "y", "z"]];

//comments like these will be ignored...

suppose myFunction -> function(x,y)
{
    return x+y;
};
print(myFunction(2,3));

{
    print("this is a new block");
    if(true)
    {
        suppose x -> 100;
        print(x);
    }
}
`
