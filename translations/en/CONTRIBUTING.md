# Contributing

This project welcomes contributions and suggestions. Most contributions require you to
agree to a Contributor License Agreement (CLA) declaring that you have the right to
and actually do, grant us the rights to use your contribution. For more details, visit
[https://cla.microsoft.com](https://cla.microsoft.com/?WT.mc_id=academic-77807-sagibbon).

When you submit a pull request, a CLA-bot will automatically determine whether you need
to provide a CLA and decorate the PR appropriately (e.g., label, comment). Simply follow the
instructions provided by the bot. You will only need to do this once across all repositories using our CLA. Please also try to tell us why you made that change so that we better understand your request.

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/?WT.mc_id=academic-77807-sagibbon).
For more information, see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/?WT.mc_id=academic-77807-sagibbon)
or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

## CI and testing

Every lesson has automated checks in the [Lesson CI workflow](../../.github/workflows/lesson-ci.yml). Content-only lessons get Markdown lint and local link checks. Runnable projects also get the install, build and test steps that apply to them: Chromium for browser interactions, pytest for the Python examples, and API tests for the bank. The weekly run tests every lesson. The **CI summary** check shows the results by lesson.

- The tests live in [`tests/`](./tests/README.md), not in the lesson folders, so the code learners open stays simple.
- To run them on your computer, follow [Run the tests on your computer](./tests/README.md#run-the-tests-on-your-computer).
- If you add a lesson or a runnable project, follow [Add a test for a new lesson](./tests/README.md#add-a-test-for-a-new-lesson).
- Pull requests never need secrets. Tests that call a real LLM run only on the weekly or manual runs.
- External links are checked weekly by the [Links workflow](../../.github/workflows/links.yml), which opens an issue listing broken links.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->