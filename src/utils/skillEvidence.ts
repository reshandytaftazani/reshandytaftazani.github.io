// Paths refer to the revisions recorded in the projects collection.
const arena = 'modelarena';
const finance = 'finance-tracker';
const desktop = 'threadcap';

function skill(id: string, name: string, project: string, path: string, example: string) {
  return { id, name, project, path, example };
}

export const domains = [
  {
    code: 'LANG', title: 'Languages',
    skills: [
      skill('python', 'Python', arena, 'apps/api/workers/runner.py', 'The Python runner loads settings, opens the job repository and starts the worker supervisor.'),
      skill('rust', 'Rust', desktop, 'src-tauri/src/navigation.rs', 'Rust types describe the actions available when returning to an agent’s terminal.'),
      skill('typescript', 'TypeScript', finance, 'frontend/src/api/transactions.ts', 'The API client shares types for transaction filters, request payloads and field errors with the form.'),
      skill('javascript', 'JavaScript', desktop, 'src/session-model.js', 'The session model checks agent names, revision numbers and connection states before updating the desktop view.'),
      skill('bash', 'Shell scripting', finance, 'docker-entrypoint.sh', 'A POSIX shell script prepares data directories and runs migrations before seeding the database.'),
    ],
  },
  {
    code: 'MLE', title: 'ML & data',
    skills: [
      skill('pytorch', 'PyTorch (CPU)', arena, 'ml/models/mlp.py', 'The neural network and its input tensors run on the CPU. The model checks the device before processing a batch.'),
      skill('scikit-learn', 'scikit-learn', arena, 'ml/preprocessing/factory.py', 'A column transformer applies separate steps to numeric and categorical features within each fold.'),
      skill('numpy', 'NumPy', arena, 'ml/preprocessing/factory.py', 'Array conversions preserve category values and set numeric types explicitly before transformation.'),
      skill('pipeline-design', 'Evaluation pipelines', arena, 'ml/training/cv.py', 'Candidate models share evaluation folds so their scores refer to the same examples.'),
      skill('sqlite', 'SQLite', arena, 'apps/api/database/repository.py', 'A local database stores queued jobs and records changes in an audit log.'),
    ],
  },
  {
    code: 'ARCH', title: 'Backend',
    skills: [
      skill('fastapi', 'FastAPI', finance, 'backend/app/api/transactions.py', 'Transaction routes use the signed-in owner to scope database queries.'),
      skill('clean-architecture', 'Layered architecture', finance, 'backend/app/api/budgets.py', 'Budget endpoints take validated requests and delegate category checks to a separate function.'),
      skill('pydantic-v2', 'Pydantic v2', finance, 'backend/app/schemas.py', 'A field validator rejects null amounts, months and years in budget updates.'),
      skill('linux-os', 'Process supervision', arena, 'apps/api/workers/supervisor.py', 'The supervisor starts a child process and waits for its outcome before publishing a result.'),
      skill('defensive-programming', 'Defensive checks', finance, 'frontend/src/api/transactions.ts', 'The client checks transaction identifiers before it sends a request.'),
    ],
  },
  {
    code: 'UI', title: 'Desktop & frontend',
    skills: [
      skill('tauri', 'Tauri', desktop, 'src-tauri/src/main.rs', 'Tauri commands connect the desktop interface to native actions, including answering an agent’s question.'),
      skill('react', 'React', finance, 'frontend/src/components/TransactionForm.tsx', 'The transaction form tracks draft values and field errors separately while a user edits an entry.'),
    ],
  },
  {
    code: 'TEST', title: 'Testing & tools',
    skills: [
      skill('pytest', 'pytest', finance, 'backend/tests/test_auth_api.py', 'Fixtures prepare the API environment for authentication tests.'),
      skill('chaos-testing', 'Worker interruption tests', arena, 'tests/integration/test_worker_lifecycle.py', 'Integration tests cover cancellation, supervisor shutdown and retries after an interruption.'),
      skill('git', 'Git', arena, 'docs/VALIDATION.md', 'Validation notes record revisions and Git checks so a reviewer can identify the code under test.'),
      skill('cicd', 'GitHub Actions (CI)', finance, '.github/workflows/ci.yml', 'The workflow runs Python tests and checks frontend types, tests and builds.'),
      skill('docker', 'Docker', finance, 'Dockerfile', 'A multi-stage build compiles the frontend in Node and prepares a Python runtime for the application.'),
    ],
  },
];
