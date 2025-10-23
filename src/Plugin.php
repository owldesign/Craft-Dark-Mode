<?php

namespace owldesign\darkmode;

use Craft;
use craft\base\Model;
use craft\base\Plugin as BasePlugin;
use owldesign\darkmode\assets\DarkModeAsset;
use owldesign\darkmode\models\Settings;
use craft\web\View;
use yii\base\Event;


/**
 * Dark Mode plugin
 *
 * @method static Plugin getInstance()
 * @method Settings getSettings()
 * @author Vadim Goncharov <support@owl-design.net>
 * @copyright Vadim Goncharov
 * @license https://craftcms.github.io/license/ Craft License
 */
class Plugin extends BasePlugin
{
    public string $schemaVersion = '1.0.0';
    public bool $hasCpSettings = true;

    public static function config(): array
    {
        return [
            'components' => [
                // Define component configs here...
            ],
        ];
    }

    public function init(): void
    {
        parent::init();

        // Check if the current request is a Control Panel request
        if (Craft::$app->getRequest()->getIsCpRequest()) {

            $this->view->registerAssetBundle(DarkModeAsset::class);
            // Load custom CSS for Dark Mode
            // Craft::$app->getView()->registerCssFile('/cp-plugin-assets/css/style.css');
        }

//        $this->attachEventHandlers();
//
//        // Any code that creates an element query or loads Twig should be deferred until
//        // after Craft is fully initialized, to avoid conflicts with other plugins/modules
//        Craft::$app->onInit(function() {
//            // ...
//        });
    }

    protected function createSettingsModel(): ?Model
    {
        return Craft::createObject(Settings::class);
    }

    protected function settingsHtml(): ?string
    {
        return Craft::$app->view->renderTemplate('dark-mode/_settings.twig', [
            'plugin' => $this,
            'settings' => $this->getSettings(),
        ]);
    }

    private function attachEventHandlers(): void
    {
        // Register event handlers here ...
        // (see https://craftcms.com/docs/5.x/extend/events.html to get started)
    }
}
