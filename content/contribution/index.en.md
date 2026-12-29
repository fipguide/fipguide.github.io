---
title: Contribution
type: general/generalinformation
---

The _FIP Guide_ is an open-source and community project. If you would like to update or add information, you can do this independently. To ensure the accuracy of the information, all changes are reviewed by the FIP Guide team before they are published.

Pages can be adjusted directly in the FIP Guide via the [Content Management System (CMS)](https://www.fipguide.org/admin). More about this in the section [Direct Editing](#direct-editing). If you already have technical background knowledge, you can make changes directly via GitHub, more about this under [GitHub Contribution](#github-contribution).

## Direct Editing

You can edit the content of the pages directly via the Content Management System (CMS). It is available at [fipguide.org/admin](https://www.fipguide.org/admin).

Please note the following points when editing:

### Login

{{% float-image
    src="login.webp"
    alt="FIP Guide CMS login"
    width="40%"
    position="left"
%}}
To log in to the FIP Guide CMS, you need a free [GitHub](https://github.com/) account. GitHub belongs to Microsoft and is a platform for collaboration in open-source projects. You can easily create the GitHub account on the [GitHub website](https://github.com/).

You can log in to the CMS with this GitHub account. During the login, the use must be confirmed with "Authorize fipguide".
{{% /float-image %}}

{{% highlight important %}}
{{% float-image
    src="fork-repository.webp"
    alt="Fork repository in FIP Guide CMS"
    width="40%"
    position="right"
%}}
When you log in for the first time, you will be asked whether a so-called _Fork_ should be created. This automatically creates your own copy of the page. This is necessary so that changes can be saved in the CMS. Please confirm this with the "Fork" button.
{{% /float-image %}}
{{% /highlight %}}

### Open Pages

On the [homepage](https://www.fipguide.org/admin) of the FIP Guide CMS, the page category can be selected in the left menu and then the desired page can be opened in the center or a new page can be created.

![FIP Guide CMS homepage](startpage.webp)

Alternatively, the page to be edited can also be opened via the FIP Guide and then modified via the CMS using the "Edit page" menu.

{{% columns %}}
{{% column width="60.5%" %}}
![Edit page on desktop menu](edit-button-desktop.en.webp)
{{% /column %}}

{{% column width="39.5%" %}}
![Edit page in mobile menu](edit-button-mobile.en.webp)
{{% /column %}}
{{% /columns %}}

{{% highlight important %}}
Changes to multiple pages can be reviewed and published together in a Change Set. See the instructions in the [Change Sets](#change-sets) section.
{{% /highlight %}}

### Edit Page

In the editing view, the corresponding page can be updated. The FIP Guide is available in different languages. You can change the language using a selection option.

![Select language in FIP Guide CMS](language.webp)

{{% float-image
    src="show-second-pane.webp"
    alt="Deactivate the parallel view with multiple languages"
    width="30%"
    position="right"
%}}
By default, two languages are displayed side by side. If you want to focus on one language, you can deactivate the parallel view of multiple languages via the global menu.

Please note that the primary language is English and some information can only be adjusted on the English page, but is then automatically applied to all languages.
{{% /float-image %}}

{{% highlight tip %}}
If you want, you can independently update all languages of the page. However, this is not absolutely necessary. You can also update information in only one language. The FIP Guide team will review the changes and then update the information in all languages.
{{% /highlight %}}

### Save and Publish Changes

{{% float-image
    src="send-for-review.webp"
    alt="Save changes in FIP Guide CMS"
    width="50%"
    position="right"
%}}
If you want to pause your work and save it, you can do this via the _Save_ button (top right). The changes are then saved on the server so that you can continue editing them later, but they are not yet published. After clicking _Save_, you will be asked whether your changes are already ready for review. Only once the status is changed to _In Review_ will the change be visible to the FIP Guide team.

The page can still be edited further even if it is in the Review status. You can also change the status again at any later point, as long as the change has not yet been finally published, see also [Continue Working](#continue-working--overview-of-changes).
{{% /float-image %}}

Every change that has been set to the _Review_ status is visible on GitHub: [FIP Guide GitHub changes (pull requests)](https://github.com/fipguide/fipguide.github.io/pulls). Your change is also visible there and comments can be left on the change. The FIP Guide team reviews the changes and, if necessary, asks questions via the comment function. You will also be informed by email about all changes.

### Continue Working / Overview of Changes

![FIP Guide CMS workflow](workflow.webp)

If you have saved your work on a page and want to continue, or if you want an overview of the status of all your changes, you can do this via the _Workflow_ menu item.

- **Draft:** Changes that are still being worked on and are not yet ready for review.
- **Review:** Changes that are being reviewed by the FIP Guide team.

Once all comments have been resolved, the FIP Guide team will publish the changes independently. After publication, the change disappears from the workflow view.

### Change Sets

A Change Set groups related edits to multiple pages and files so the FIP Guide team can review them together. Start one before editing: in the _Workflow_ menu, select _New Change Set_ and give it a name. All changes you save while the set is active are included; changes saved before starting it are not.

After your first save, the set appears in _Workflow_ and you can return to it later. Select _Review_ to see its contents. Keep the status as _Draft_ while you are working. When everything is ready, change the status to _In Review_ on the review screen. This opens one pull request containing all the changes. The FIP Guide team reviews and publishes the contribution. Select _Leave_ to return to your usual branch.

## Translations

Translations are primarily created with AI. We need native speakers to review the content in their languages and revise sentences that are linguistically incorrect or unnatural, while preserving the original meaning.

We maintain a styleguide for each language. You can update the styleguides and add translations for technical terminology to the translation index via the CMS.

## GitHub Contribution

The FIP Guide uses the static website generator [_Hugo_](https://gohugo.io/) to create the website. The page can be edited directly in [GitHub](https://github.com/fipguide/fipguide.github.io/) via the web IDE or your local development environment. Further information and help are available in the [GitHub wiki](https://github.com/fipguide/fipguide.github.io/wiki) and [contribution guide](https://github.com/fipguide/fipguide.github.io/blob/main/CONTRIBUTING.md).

## Support

If you need help with editing, you can contact us at any time by email or via the FIP Guide Community. Further information can be found on the [contact page](/contact).
