### Prerequisites
- Node.js installed
- asar CLI installed:
```bash
npm i -g asar
```

### Steps
1. Clone the repository:
```bash
git clone https://github.com/nphoangquan/starumlsource.git
```
2. Rename the cloned folder to `app`.
3. Move the `app` folder to:
```
C:\Program Files\StarUML\resources
```
4. Open an elevated terminal in `C:\Program Files\StarUML\resources` and run:
```bash
asar pack app app.asar
```
5. Restart StarUML.

### Notes
- It's recommended to back up the original `app.asar` before replacing it.
- On Windows, use an Administrator terminal when writing to `Program Files`.
- Repo: `https://github.com/nphoangquan/starumlsource.git`