# Create a workspace

[中文](../zh-CN/getting-started.md) · [Home](../../README.md)

1. Check [prerequisites](environment.md). From the [template](https://github.com/lightrao/pi-engineering-studio-v2/generate), create a private repository. You need read access to the template. Clone **your** repository. Don't work in a clone whose push target is the template.
2. In the root, run `git remote -v`, `node scripts/validate.mjs`, then `pi`. The script checks JSON, the Subagents declaration, core role files, the workspace and local file links, not authentication or runtime behavior. Review project code before trusting it. Use `/login` and `/model` to connect your main model. If an optional service asks for approval, you can decline it for this walkthrough.
3. With persistent project trust, run `pi list` in another terminal at the root. Check user and project packages separately. A listing shows configuration, not successful loading. Look for the project package `@tintinweb/pi-subagents@0.27.0`. In Pi, use `/agents` to check that `scout`, `worker` and `evaluator` come from this project. [Choose available models](customization.md) before asking them to work.
4. Run the [read-only task](../../README.md#first-five-minutes). Wait for the child to finish; inspect its tool result. Before starting a product, `git status --short` should show only changes you chose to make. Then try [a small app](examples.md).

**Returning tomorrow?** Open the same root and run `pi`. On another machine, clone your own repo and repeat environment setup. Keep product files in `workspace/` and back up your changes. Template updates do not flow into existing copies automatically. To reproduce a release exactly, inspect that tag rather than assuming the template button uses it.
