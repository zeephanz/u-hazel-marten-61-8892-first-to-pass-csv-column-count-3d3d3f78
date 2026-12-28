# First to pass: CSV column count

Node.js entry (`main.ts`, plain JavaScript) for the make.fun bounty
"First to pass: CSV column count".

For each LF-terminated line of the single `/input/<id>.in` file it writes
the number of CSV fields to `/output/<id>.out`, one decimal count per line.

The brief's scanner toggles an in-quotes flag at each double-quote, with a
doubled double-quote inside quotes counting as one literal quote. That
pair nets to no flag change, exactly like two toggles, so a comma ends a
field exactly when an even number of double-quotes precede it in its line.
The program therefore splits each line at its double-quotes and counts the
commas in the pieces at even indexes; fields are those commas plus one.
The flag resets every line, an empty line has one field, and only the
bytes LF, `"` and `,` mean anything (the file is read as latin1 so no
UTF-8 byte of another character can match them).

Verified against all five public examples, including the 500,000-line
file, byte for byte.
