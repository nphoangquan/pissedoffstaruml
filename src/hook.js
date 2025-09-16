// Customized by: nphoangquan (https://github.com/nphoangquan/pissedoffstaruml)
const crypto = require("crypto"), originalAjax = $.ajax;
const fs = require("fs"), path = require("path");

function generateSo() {
    /*
    * macOS, Linux: process.env.HOME
    * Windows: process.env.USERPROFILE
    * */
    const USER_HOME = process.env.HOME || process.env.USERPROFILE
    let productPath, soPath;
    switch (process.platform) {
        case "darwin":
            productPath = path.join(USER_HOME, "Library", "Application Support", "StarUML");
            soPath = path.join(productPath, "lib.so");
            break;
        case "win32":
            productPath = path.join(USER_HOME, "AppData", "Roaming", "StarUML");
            soPath = path.join(productPath, "lib.so");
            break;
        case "linux":
            productPath = path.join(USER_HOME, ".config", "StarUML");
            soPath = path.join(productPath, "lib.so");
            break
        default:
            app.toast.info(`[Custom StarUML] Unsupported system.`)
            return
    }

    if (fs.existsSync(soPath)) {
        fs.unlinkSync(soPath);
        // app.toast.info('[Custom StarUML] lib.so has been deleted');
    }

    fs.writeFileSync(soPath, '9'.repeat(309), 'utf8');
    fs.writeFileSync(path.join(productPath, "license.key"), JSON.stringify(generateLicenseInfo()));
    // app.toast.info(`[Custom StarUML] lib.so has been generated to ${soPath}`);
}

const SK = "DF9B72CC966FBE3A46F99858C5AEE";

const generateLicenseInfo = () => {
    const licenseInfo = {
        name: "GitHub: nphoangquan/pissedoffstaruml",
        product: "STARUML.V6",
        licenseType: "PRO",
        quantity: "GitHub: nphoangquan/pissedoffstaruml",
        timestamp: `8640000000000000`,
        crackedAuthor: "Author: nphoangquan",
        licenseKey: ""
    };
    licenseInfo.licenseKey = crypto.createHash("sha1").update(`${SK}${licenseInfo.name}${SK}${licenseInfo.product}-${licenseInfo.licenseType}${SK}${licenseInfo.quantity}${SK}${licenseInfo.timestamp}${SK}`).digest("hex").toUpperCase();
    return licenseInfo;
};
generateSo();
$.ajax = options => {
    if (options.url === "https://staruml.io/api/license/validate") {
        const deferred = $.Deferred();
        app.toast.info('[Custom StarUML] Intercepted validate request.');
        setTimeout(() => deferred.resolve(generateLicenseInfo()), 0)
        return deferred.promise();
    }
    return originalAjax.call($, options)
}

/**
 * Deprecated as of December 10, 2024
 */
/*
const http = require("http"), url = require("url"), hostname = "127.0.0.1", port = 3220;
const server = http.createServer((req, res) => {
    const {pathname} = url.parse(req.url, true);
    if (pathname === "/api/license/validate") {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.statusCode = 200;
        res.end(JSON.stringify(generateLicenseInfo()));
        console.log(`[Custom StarUML] Validate hooked by Custom StarUML Server`);
    }
});
server.listen(port, hostname, () => console.log(`[Custom StarUML] Server is running`));
*/