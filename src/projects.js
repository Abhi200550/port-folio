export const projects = [
  {
    slug:'spec2test', title:'Spec2Test', repo:'speck2test', area:'AI & QA', stack:'React · Python · FastAPI',
    line:'Turn software requirements into test scenarios.',
    problem:'Reviewing a long requirements document makes it easy to overlook an edge case.',
    build:'I connected a React workspace to a Python API that accepts a document, extracts its text and generates scenarios for review. Teams can compare revisions and export test cases.',
    check:'Try a small requirement with a clear boundary, then compare the generated cases against that boundary. Some AI operations use mock responses without a configured provider. Jira requirement retrieval is simulated.'
  },
  {
    slug:'inventory', title:'Mini ERP + CRM', repo:'mini-erp-crm-portal', area:'Full stack', stack:'TypeScript · Express · PostgreSQL',
    line:'Link customer orders to inventory movements.',
    problem:'When a dispatch note and the stock ledger are updated separately, they can disagree.',
    build:'I connected customer and product records to delivery challans. When a challan is confirmed, the server checks available stock and records the deduction and stock movement in a PostgreSQL transaction.',
    check:'Use a test database to confirm an order, then try one with insufficient stock. Check that a rejected order leaves the ledger unchanged.'
  },
  {
    slug:'vision', title:'Object Detection', repo:'Real-Time-Object-Detection', area:'Computer vision', stack:'React · TensorFlow.js · COCO-SSD',
    line:'Identify objects in a webcam feed and speak their names.',
    problem:'A visual label alone is difficult to use when someone cannot keep looking at the screen.',
    build:'I run COCO-SSD in the browser, overlay detections on a canvas and use speech synthesis to announce labels. A confidence threshold and a cooldown reduce repeated announcements.',
    check:'Try a familiar object in different lighting. Camera access requires permission. This prototype can misidentify objects and is unsuitable for navigation or safety decisions.'
  },
  {
    slug:'shortlist', title:'Shortlist', repo:'shortlist-mern', area:'Full stack', stack:'React · Express · MongoDB',
    line:'Track multiple applications at the same company.',
    problem:'Two roles at one company can be at different interview stages. A tracker with one record per company loses that distinction.',
    build:'I gave each application its own record and added stage filters and search. React and Express share one list of valid stages.',
    check:'The local test suite covered invalid inputs, creating and editing applications, separate roles at one company and a desktop and mobile browser workflow. This is a single-user demo.'
  },
  {
    slug:'railtrack', title:'RailTrack', repo:'booking', area:'Full stack', stack:'React · Supabase · PostgreSQL',
    line:'Search trains, reserve seats and cancel tickets.',
    problem:'Two people can try to book the last available seat at the same time.',
    build:'I moved the seat check and booking update into a PostgreSQL function. A row lock serializes competing updates. A separate cancellation function restores seats.',
    check:'Use two test accounts to request the last seat concurrently. Verify one booking succeeds and cancellation restores the count. This is a reservation demo.'
  },
  {
    slug:'devtools', title:'DevTools Hub', repo:'devtools-hub', area:'Developer tools', stack:'Astro · React · TypeScript',
    line:'Format JSON, compare text and inspect API responses.',
    problem:'Developers often switch between several websites to check small pieces of data.',
    build:'I grouped twelve browser utilities in one Astro project. The API tester reads the response body once and preserves the original text when JSON parsing fails.',
    check:'The formatter passed local checks with valid JSON, malformed JSON and plain text. The API tester sends requests to the URL you enter.'
  }
]
