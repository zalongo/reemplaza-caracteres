import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
	let disposable = vscode.commands.registerCommand("limpiar-caracteres.limpiar", () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			vscode.window.showInformationMessage("No hay un editor activo");
			return;
		}

		const document = editor.document;
		const text = document.getText();

		// Mapa de reemplazos
		const reemplazos: { [key: string]: string } = {
			"Ã¡": "á",
			"Ã©": "é",
			"Ã­": "í",
			"Ã³": "ó",
			Ãº: "ú",
			"Ã": "Á",
			"Ã‰": "É",
			"Ã": "Í",
			"Ã“": "Ó",
			Ãš: "Ú",
			"Ã±": "ñ",
			"Ã‘": "Ñ",
			"â": "“",
			"â": "”",
			"â": "–",
			"â": "’",
			"â¦": "…",
			"Â¿": "¿",
			"Â¡": "¡",
			Â: "",
		};

		let nuevoTexto = text;
		for (const [mal, bien] of Object.entries(reemplazos)) {
			const regex = new RegExp(mal, "g");
			nuevoTexto = nuevoTexto.replace(regex, bien);
		}

		const edit = new vscode.WorkspaceEdit();
		const start = new vscode.Position(0, 0);
		const end = new vscode.Position(document.lineCount, 0);
		const range = new vscode.Range(start, end);

		edit.replace(document.uri, range, nuevoTexto);
		vscode.workspace.applyEdit(edit);
		vscode.window.showInformationMessage("Caracteres especiales reemplazados");
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}
