import * as vscode from "vscode";
import { DatabaseSync } from "node:sqlite";
import os from "os";
import path from "path";

export function activate(context: vscode.ExtensionContext) {
	const channel = vscode.window.createOutputChannel("SQLite (node:sqlite)");
	context.subscriptions.push(channel);

	try {
		const dbPath = path.join(
			os.homedir(),
			"Library",
			"Application Support",
			"Cursor",
			"User",
			"globalStorage",
			"state.vscdb"
		);

		const db = new DatabaseSync(dbPath);

		const stmt = db.prepare(
			`SELECT key, value FROM itemTable where key = 'cursorAuth/accessToken' or key = 'storage.serviceMachineId'`
		);

		const rows = stmt.all() as Array<{ key: string; value: string }>;

		channel.clear();

		if (rows.length === 0) {
			channel.append("Internal JWT not found");
		} else {
			channel.appendLine("Internal JWT found:");
			for (const row of rows) {
				channel.appendLine(`${row.key}: ${row.value}`);
			}
		}

		channel.show(true);

		db.close();
	} catch (err: any) {
		const msg = err?.message ?? String(err);
		channel.appendLine(`Error: ${msg}`);
		channel.show(true);
		vscode.window.showErrorMessage(`SQLite error: ${msg}`);
	}
}

export function deactivate() { }

