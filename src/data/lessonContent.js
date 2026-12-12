/**
 * @fileoverview Content for the SRP Refactor Lab, drawn directly from
 * "Unit 4 Lesson 03 - Single Responsibility Principle". Keeping this data
 * separate from the stage components means the lesson text can be edited
 * without touching any interaction logic.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */

/** @typedef {{ id: string, label: string, text: string }} CodeChip */
/** @typedef {{ id: string, name: string, description: string }} Bucket */

/**
 * Uncle Bob's opening explanation of SRP, shown on the intro stage.
 * @type {string}
 */
export const INTRO_QUOTE =
  'A function should do one thing, and do it well. If I can’t describe what it does without using the word "and", it’s doing too much!';

/**
 * The messy function from the lesson slides, kept verbatim.
 * @type {string}
 */
export const MESSY_ORDER_CODE = `def process_order(order):
    # Calculate total
    total = 0
    for item in order:
        total += item["price"]

    # Apply discount
    if total > 100:
        total *= 0.9

    # Print receipt
    print("Order total:", total)

    # Save to file
    file = open("orders.txt", "a")
    file.write(str(total) + "\\n")
    file.close()`;

/**
 * Discussion prompts from the "Look at this function" slide. Shown as
 * reflection text, not graded.
 * @type {string[]}
 */
export const INTRO_QUESTIONS = [
  'How many different jobs is this function doing?',
  'What happens if the file-saving part breaks?',
  'What if we want to reuse just the discount logic?',
];

/**
 * The four responsibility buckets students sort process_order's lines into.
 * @type {Bucket[]}
 */
export const ORDER_BUCKETS = [
  { id: 'calculate_total', name: 'calculate_total()', description: 'Works out the running total' },
  { id: 'apply_discount', name: 'apply_discount()', description: 'Applies the 10% discount rule' },
  { id: 'print_receipt', name: 'print_receipt()', description: 'Shows the total to the customer' },
  { id: 'save_order', name: 'save_order()', description: 'Writes the order to a file' },
];

/**
 * Draggable (click-to-select) chips cut from the messy process_order
 * function, each belonging to exactly one bucket above.
 * @type {CodeChip[]}
 */
export const ORDER_CHIPS = [
  { id: 'c1', label: 'Start the running total', text: 'total = 0', bucket: 'calculate_total' },
  { id: 'c2', label: 'Add up every item’s price', text: 'for item in order:\n    total += item["price"]', bucket: 'calculate_total' },
  { id: 'c3', label: 'Check if the order earns a discount', text: 'if total > 100:', bucket: 'apply_discount' },
  { id: 'c4', label: 'Take 10% off the total', text: 'total *= 0.9', bucket: 'apply_discount' },
  { id: 'c5', label: 'Show the total on screen', text: 'print("Order total:", total)', bucket: 'print_receipt' },
  { id: 'c6', label: 'Open the orders file', text: 'file = open("orders.txt", "a")', bucket: 'save_order' },
  { id: 'c7', label: 'Write the total into the file', text: 'file.write(str(total) + "\\n")', bucket: 'save_order' },
  { id: 'c8', label: 'Close the file', text: 'file.close()', bucket: 'save_order' },
];

/**
 * The refactored functions, assembled from the sorted chips, exactly as
 * they appear on the "Applying SRP" slide.
 * @type {string}
 */
export const CLEAN_ORDER_CODE = `def calculate_total(order):
    total = 0
    for item in order:
        total += item["price"]
    return total

def apply_discount(total):
    if total > 100:
        return total * 0.9
    return total

def print_receipt(total):
    print("Order total:", total)

def save_order(total):
    with open("orders.txt", "a") as file:
        file.write(str(total) + "\\n")`;

/**
 * Pain points of the original function versus benefits of the refactor,
 * drawn from the "Why One Responsibility?" and "Applying SRP" slides.
 * @type {{ before: string[], after: string[] }}
 */
export const WHY_IT_MATTERS = {
  before: ['Harder to debug', 'Harder to test', 'Harder to reuse', 'More fragile when modified'],
  after: ['Does one job', 'Has one reason to change', 'Can be tested independently', 'Easier to debug and reuse'],
};

/**
 * The stretch function from the "Applied Practical Task" slide, used in
 * the independent-application stage.
 * @type {string}
 */
export const MESSY_REGISTER_CODE = `def register_user(username, password):
    if len(password) < 8:
        print("Password too short")
        return

    encrypted = password[::-1]

    file = open("users.txt", "a")
    file.write(username + "," + encrypted + "\\n")
    file.close()

    print("User registered successfully")`;

/**
 * Responsibility buckets for the register_user stretch exercise. Deliberately
 * unscaffolded compared to the order exercise - students apply SRP on their
 * own this time.
 * @type {Bucket[]}
 */
export const REGISTER_BUCKETS = [
  { id: 'validate_password', name: 'validate_password()', description: 'Checks the password is long enough' },
  { id: 'encrypt_password', name: 'encrypt_password()', description: 'Turns the password into its stored form' },
  { id: 'save_user', name: 'save_user()', description: 'Writes the user to a file' },
  { id: 'confirm_registration', name: 'confirm_registration()', description: 'Tells the user it worked' },
];

/**
 * Chips for the register_user stretch exercise.
 * @type {CodeChip[]}
 */
export const REGISTER_CHIPS = [
  { id: 'r1', label: 'Check the password is 8+ characters', text: 'if len(password) < 8:\n    print("Password too short")\n    return', bucket: 'validate_password' },
  { id: 'r2', label: 'Reverse the password', text: 'encrypted = password[::-1]', bucket: 'encrypt_password' },
  { id: 'r3', label: 'Open the users file', text: 'file = open("users.txt", "a")', bucket: 'save_user' },
  { id: 'r4', label: 'Write the username and password', text: 'file.write(username + "," + encrypted + "\\n")', bucket: 'save_user' },
  { id: 'r5', label: 'Close the file', text: 'file.close()', bucket: 'save_user' },
  { id: 'r6', label: 'Print a success message', text: 'print("User registered successfully")', bucket: 'confirm_registration' },
];

/**
 * The closing "Think" exit-ticket prompt from the final slide.
 * @type {string}
 */
export const EXIT_TICKET_QUESTION = 'Why should a function only have one responsibility?';
