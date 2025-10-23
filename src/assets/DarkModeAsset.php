<?php

namespace owldesign\darkmode\assets;

use craft\web\AssetBundle;
use craft\web\assets\cp\CpAsset;

class DarkModeAsset extends AssetBundle
{
    public function init()
    {
        $this->sourcePath = __DIR__;
        $this->depends = [
            CpAsset::class,
        ];
        $this->js = [
            'dark-mode.js',
        ];
        $this->css = [
            'dark-mode.css',
        ];
        parent::init();
    }
}