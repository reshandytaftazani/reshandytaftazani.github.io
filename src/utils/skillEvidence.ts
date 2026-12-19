// Paths refer to the revisions recorded in the projects collection.
const arena = 'modelarena';
const finance = 'finance-tracker';
const desktop = 'threadcap';

function skill(
  id: string,
  name: string,
  project: string,
  path: string,
  example: string,
  nodes: [string, string, string]
) {
  return { id, name, project, path, example, nodes };
}

export const domains = [
  {
    code: 'LANG',
    title: 'Languages',
    skills: [
      skill('python', 'Python', arena, 'apps/api/workers/runner.py', 'The Python runner loads settings, opens the job repository and starts the worker supervisor.', ['FastAPI', 'Worker', 'SQLite']),
      skill('rust', 'Rust', desktop, 'src-tauri/src/navigation.rs', 'Rust types describe the actions available when returning to an agent’s terminal.', ['Rust', 'Tauri', 'Window']),
      skill('typescript', 'TypeScript', finance, 'frontend/src/api/transactions.ts', 'The API client shares types for transaction filters, request payloads and field errors with the form.', ['Client', 'React', 'FastAPI']),
      skill('javascript', 'JavaScript', desktop, 'src/session-model.js', 'The session model checks agent names, revision numbers and connection states before updating the desktop view.', ['Session', 'Model', 'Overlay']),
      skill('bash', 'Shell scripting', finance, 'docker-entrypoint.sh', 'A POSIX shell script prepares data directories and runs migrations before seeding the database.', ['Migrate', 'Seed', 'Server']),
    ],
  },
  {
    code: 'MLE',
    title: 'ML & data',
    skills: [
      skill('pytorch', 'PyTorch (CPU)', arena, 'ml/models/mlp.py', 'The neural network and its input tensors run on the CPU. The model checks the device before processing a batch.', ['Tensor', 'CPU MLP', 'Metrics']),
      skill('scikit-learn', 'scikit-learn', arena, 'ml/preprocessing/factory.py', 'A column transformer applies separate steps to numeric and categorical features within each fold.', ['Fold', 'Transform', 'Fit']),
      skill('numpy', 'NumPy', arena, 'ml/preprocessing/factory.py', 'Array conversions preserve category values and set numeric types explicitly before transformation.', ['Schema', 'NumPy', 'Matrix']),
      skill('pipeline-design', 'Evaluation pipelines', arena, 'ml/training/cv.py', 'Candidate models share evaluation folds so their scores refer to the same examples.', ['Split 42', '5 Folds', 'Replay']),
      skill('sqlite', 'SQLite', arena, 'apps/api/database/repository.py', 'A local database stores queued jobs and records changes in an audit log.', ['Queue', 'SQLite', 'Audit']),
    ],
  },
  {
    code: 'ARCH',
    title: 'Backend',
    skills: [
      skill('fastapi', 'FastAPI', finance, 'backend/app/api/transactions.py', 'Transaction routes use the signed-in owner to scope database queries.', ['Request', 'FastAPI', 'SQLite']),
      skill('clean-architecture', 'Layered architecture', finance, 'backend/app/api/budgets.py', 'Budget endpoints take validated requests and delegate category checks to a separate function.', ['Route', 'Service', 'Store']),
      skill('pydantic-v2', 'Pydantic v2', finance, 'backend/app/schemas.py', 'A field validator rejects null amounts, months and years in budget updates.', ['Payload', 'Pydantic', '422/200']),
      skill('linux-os', 'Process supervision', arena, 'apps/api/workers/supervisor.py', 'The supervisor starts a child process and waits for its outcome before publishing a result.', ['Signal', 'Supervisor', 'Exit']),
      skill('defensive-programming', 'Defensive checks', finance, 'frontend/src/api/transactions.ts', 'The client checks transaction identifiers before it sends a request.', ['Guard', 'Filter', 'Owner']),
    ],
  },
  {
    code: 'UI',
    title: 'Desktop & frontend',
    skills: [
      skill('tauri', 'Tauri', desktop, 'src-tauri/src/main.rs', 'Tauri commands connect the desktop interface to native actions, including answering an agent’s question.', ['IPC', 'Tauri', 'Handler']),
      skill('react', 'React', finance, 'frontend/src/components/TransactionForm.tsx', 'The transaction form tracks draft values and field errors separately while a user edits an entry.', ['Draft', 'React', 'Submit']),
    ],
  },
  {
    code: 'TEST',
    title: 'Testing & tools',
    skills: [
      skill('pytest', 'pytest', finance, 'backend/tests/test_auth_api.py', 'Fixtures prepare the API environment for authentication tests.', ['Fixture', 'pytest', 'Assert']),
      skill('chaos-testing', 'Worker interruption tests', arena, 'tests/integration/test_worker_lifecycle.py', 'Integration tests cover cancellation, supervisor shutdown and retries after an interruption.', ['Cancel', 'Drain', 'Retry']),
      skill('git', 'Git', arena, 'docs/VALIDATION.md', 'Validation notes record revisions and Git checks so a reviewer can identify the code under test.', ['Commit', 'Check', 'Report']),
      skill('cicd', 'GitHub Actions (CI)', finance, '.github/workflows/ci.yml', 'The workflow runs Python tests and checks frontend types, tests and builds.', ['Lint', 'Test', 'Build']),
      skill('docker', 'Docker', finance, 'Dockerfile', 'A multi-stage build compiles the frontend in Node and prepares a Python runtime for the application.', ['Node', 'Python', 'Image']),
    ],
  },
];
